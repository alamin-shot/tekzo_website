"use client";

import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { FiX } from "react-icons/fi";
import type { ChangeEvent } from "react";
import type { AddAddressPopupProps, AddressFieldProps, AddressForm } from "@/types/props/dashboard";
import { fieldsOf, findList, lengthStrict, mapList, rec } from "@/lib/json";
import { idKey, inputValue, nodeOf } from "@/lib/render";
import { apiErrorMessage, fieldErrorOf } from "@/lib/http/apiErrorMessage";
import { addressTypeOf, checkBdPhone } from "@/lib/address";
import type { AddressType } from "@/types/address";

const TYPES: { key: AddressType; icon: string; display: string }[] = [
  { key: "office", icon: "💼", display: "OFFICE" },
  { key: "home", icon: "🏠", display: "HOME" },
  { key: "other", icon: "📍", display: "OTHERS" },
];
const LABEL_MAX = 50;
const strOf = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const takenMessage = (key: AddressType): string => `You already have a${key === "office" ? "n Office" : " Home"} address`;

const initialForm: AddressForm = {
  district_id: "",
  district_name: "",
  area_id: "",
  area_name: "",
  thana: "",
  postcode: "",
  street: "",
  type: "office",
  label: "",
  forSomeoneElse: false,
  recipient_name: "",
  recipient_phone: "",
};

function Field({ label, required, children }: AddressFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide">
        {label}
        {required && <span className="text-rose-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full border border-slate-200 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white " +
  "bg-slate-50 dark:bg-white/[0.04] outline-none transition-all duration-150 " +
  "focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 " +
  "placeholder:text-slate-400 dark:placeholder:text-slate-500";

export default function AddAddressPopup({
  onClose,
  onSave,
  initialData = null,
  takenTypes = [],
  defaultType,
}: AddAddressPopupProps) {
  const [form, setForm] = useState<AddressForm>(initialForm);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Record<string, unknown>>({});
  const [saveLoading, setSaveLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  // Type the address had when the modal opened (an existing Home / Office keeps its slot).
  const [originalType, setOriginalType] = useState<AddressType | null>(null);

  const [districts, setDistricts] = useState<unknown>([]);
  const [areas, setAreas] = useState<unknown>([]);
  const [districtsLoading, setDistrictsLoading] = useState(true);
  const [areasLoading, setAreasLoading] = useState(false);

  // ✅ Districts fetch
  useEffect(() => {
    const fetchDistricts = async () => {
      setDistrictsLoading(true);
      try {
        const data = await clientFetchAPI("/districts", "GET");
        setDistricts(rec(data)?.data || []);
      } catch (err) {
        console.error("Districts fetch failed:", err);
      } finally {
        setDistrictsLoading(false);
      }
    };
    fetchDistricts();
  }, []);

  // ✅ Areas fetch — district_id change হলে
  useEffect(() => {
    if (!form.district_id) {
      setAreas([]);
      return;
    }
    const fetchAreas = async () => {
      setAreasLoading(true);
      try {
        const data = await clientFetchAPI(`/areas/${String(form.district_id)}`, "GET");
        setAreas(rec(data)?.data || []);
      } catch (err) {
        console.error("Areas fetch failed:", err);
      } finally {
        setAreasLoading(false);
      }
    };
    fetchAreas();
  }, [form.district_id]);

  // ✅ areas load edit mode এ area_id + thana + postcode confirm
  useEffect(() => {
    const ini = rec(initialData);
    if (!isEditMode || lengthStrict(areas) === 0 || !ini?.area_id) return;
    setForm((p) => ({
      ...p,
      area_id: ini.area_id || "",
      thana: rec(ini.area)?.thana || "",
      postcode: rec(ini.area)?.postcode || "",
    }));
  }, [areas, isEditMode, initialData]);

  // ✅ Animation
  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // ✅ Edit mode এ form populate
  useEffect(() => {
    const ini = rec(initialData);
    if (!initialData || !ini?.id) {
      // New address: the requested slot, else the first one still free (Other is always free).
      const free = TYPES.map((t) => t.key).filter((k) => k === "other" || !takenTypes.includes(k));
      const start = defaultType && free.includes(defaultType) ? defaultType : (free[0] ?? "other");
      setForm({ ...initialForm, type: start });
      setOriginalType(null);
      setIsEditMode(false);
      return;
    }
    const type = addressTypeOf(ini);
    setOriginalType(type);
    setIsEditMode(true);
    setForm({
      ...initialForm,
      district_id: ini.district_id || "",
      area_id: ini.area_id || "",
      thana: rec(ini.area)?.thana || "",
      postcode: rec(ini.area)?.postcode || "",
      street: ini.street || "",
      type,
      label: type === "other" && strOf(ini.label).toLowerCase() !== "others" ? strOf(ini.label) : "",
      forSomeoneElse: Boolean(ini.recipient_name),
      recipient_name: ini.recipient_name || "",
      recipient_phone: ini.recipient_phone || "",
    });
    // takenTypes / defaultType are read once, when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 260);
  };

  const set = (field: keyof AddressForm, value: unknown) => setForm((p) => ({ ...p, [field]: value }));

  const handleDistrictChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selected = rec(findList(districts, (d) => fieldsOf(d).id == e.target.value));
    setIsEditMode(false);
    setForm((p) => ({
      ...p,
      district_id: selected?.id || "",
      district_name: selected?.name || "",
      area_id: "",
      area_name: "",
      thana: "",
      postcode: "",
    }));
    setErrors((p) => ({ ...p, district_id: null }));
  };

  const handleAreaChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selected = rec(findList(areas, (a) => fieldsOf(a).id == e.target.value));
    setForm((p) => ({
      ...p,
      area_id: selected?.id || "",
      area_name: selected?.name || "",
      thana: selected?.thana || "",
      postcode: selected?.postcode || "",
    }));
    setErrors((p) => ({ ...p, area_id: null }));
  };

  // Home / Office are one each; the address being edited may keep its own slot.
  const typeTaken = (key: AddressType): boolean => key !== "other" && takenTypes.includes(key) && originalType !== key;

  const validate = () => {
    const required = {
      district_id: "District",
      area_id: "Upazila / Area",
      street: "Street Address",
    };
    // UPD-005: a recipient is required when the order is for someone else
    const forOther = form.forSomeoneElse
      ? { recipient_name: "Recipient name", recipient_phone: "Recipient phone" }
      : {};
    const named = form.type === "other" ? { label: "Address name" } : {};
    const next: Record<string, string> = {};
    Object.entries({ ...required, ...named, ...forOther }).forEach(([k, label]) => {
      const value = fieldsOf(form)[k];
      if (!(value === null || value === undefined ? undefined : String(value).trim())) next[k] = `${label} is required`;
    });
    if (form.type === "other" && form.label.trim().length > LABEL_MAX) next.label = `Address name can be at most ${LABEL_MAX} characters`;
    if (form.forSomeoneElse && !next.recipient_phone) {
      const phone = checkBdPhone(strOf(form.recipient_phone));
      if (!phone.ok) next.recipient_phone = phone.error;
    }
    if (typeTaken(form.type)) next.type = takenMessage(form.type);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const phoneOf = (v: unknown): string => {
    const phone = checkBdPhone(strOf(v));
    return phone.ok ? phone.normalized : strOf(v).trim();
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaveLoading(true);
    try {
      await onSave({
        new_district_id: form.district_id,
        area_id: form.area_id,
        thana: form.thana,
        postcode: form.postcode,
        street: form.street,
        type: form.type,
        label: form.type === "home" ? "Home" : form.type === "office" ? "Office" : form.label.trim(),
        // null clears a saved recipient on edit
        recipient_name: form.forSomeoneElse ? strOf(form.recipient_name).trim() : null,
        recipient_phone: form.forSomeoneElse ? phoneOf(form.recipient_phone) : null,
      });
    } catch (err) {
      // 422: show the backend's field messages next to their inputs
      const fieldMessages: Record<string, string> = {};
      // 422 without `errors` (e.g. a duplicate Home / Office race) falls through to the top-level message.
      for (const key of ["type", "label", "recipient_name", "recipient_phone", "street", "area_id", "new_district_id"]) {
        const message = fieldErrorOf(err, key);
        if (message) fieldMessages[key === "new_district_id" ? "district_id" : key] = message;
      }
      setErrors((p) => ({ ...p, ...fieldMessages, general: Object.keys(fieldMessages).length ? null : apiErrorMessage(err, "Failed to save the address.") }));
    } finally {
      setSaveLoading(false);
    }
  };

  const overlayBase =
    "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity duration-250";
  const boxBase =
    "relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl transition-all duration-[260ms]";

  return (
    <div
      className={`${overlayBase} ${visible ? "opacity-100" : "opacity-0"}`}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className={`${boxBase} ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"}`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 rounded-t-3xl" />

        <div className="p-6 md:p-8">
          {/* Header & Close button */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
                {rec(initialData)?.id ? "Edit Address" : "Add New Address"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {rec(initialData)?.id
                  ? "Update your saved delivery address details."
                  : "Fill in the details below to save a new delivery address."}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* District + Area + Thana */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {/* District */}
            <Field label="District" required>
              <div className="relative">
                <select
                  className={`${inputCls} appearance-none pr-8 ${errors.district_id ? "border-rose-400 focus:ring-rose-100" : ""} ${districtsLoading ? "opacity-50" : ""}`}
                  value={inputValue(form.district_id)}
                  onChange={handleDistrictChange}
                  disabled={districtsLoading}
                >
                  <option value="" className="dark:bg-[#0f182c]">
                    {districtsLoading ? "Loading..." : "Select District"}
                  </option>
                  {mapList(districts, (d) => (
                    <option key={idKey(d)} value={inputValue(fieldsOf(d).id)} className="dark:bg-[#0f182c]">
                      {nodeOf(fieldsOf(d).name)}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  ▾
                </span>
              </div>
              {nodeOf(errors.district_id && (
                <p className="text-xs text-rose-500 mt-0.5">
                  {nodeOf(errors.district_id)}
                </p>
              ))}
            </Field>

            {/* Area */}
            <Field label="Upazila / Area" required>
              <div className="relative">
                <select
                  className={`${inputCls} appearance-none pr-8 disabled:opacity-50 ${errors.area_id ? "border-rose-400 focus:ring-rose-100" : ""}`}
                  value={inputValue(form.area_id)}
                  onChange={handleAreaChange}
                  disabled={!form.district_id || areasLoading}
                >
                  <option value="" className="dark:bg-[#0f182c]">
                    {areasLoading ? "Loading..." : "Select Area"}
                  </option>
                  {mapList(areas, (a) => (
                    <option key={idKey(a)} value={inputValue(fieldsOf(a).id)} className="dark:bg-[#0f182c]">
                      {nodeOf(fieldsOf(a).name)}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  ▾
                </span>
              </div>
              {nodeOf(errors.area_id && (
                <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.area_id)}</p>
              ))}
            </Field>

            {/* Thana */}
            <Field label="Thana">
              <input
                className={inputCls}
                placeholder="Enter thana"
                value={inputValue(form.thana)}
                onChange={(e) => set("thana", e.target.value)}
              />
            </Field>
          </div>

          {/* Postal Code + Street */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {/* Postcode */}
            <Field label="Postal Code">
              <input
                className={inputCls}
                placeholder="Enter postal code"
                value={inputValue(form.postcode)}
                onChange={(e) => set("postcode", e.target.value)}
              />
            </Field>

            {/* Street */}
            <div className="sm:col-span-2">
              <Field label="Street Address" required>
                <input
                  className={`${inputCls} ${errors.street ? "border-rose-400 focus:ring-rose-100" : ""}`}
                  placeholder="House, road, landmark details"
                  value={inputValue(form.street)}
                  onChange={(e) => {
                    set("street", e.target.value);
                    setErrors((p) => ({ ...p, street: null }));
                  }}
                />
                {nodeOf(errors.street && (
                  <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.street)}</p>
                ))}
              </Field>
            </div>
          </div>

          {/* Deliver to someone else (UPD-005) */}
          <label className="flex items-center gap-2.5 mb-4 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.forSomeoneElse}
              onChange={(e) => {
                set("forSomeoneElse", e.target.checked);
                setErrors((p) => ({ ...p, recipient_name: null, recipient_phone: null }));
              }}
              className="w-4 h-4 accent-emerald-500"
            />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">This order is for someone else</span>
          </label>
          {form.forSomeoneElse && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <Field label="Recipient Name" required>
                <input
                  className={`${inputCls} ${errors.recipient_name ? "border-rose-400 focus:ring-rose-100" : ""}`}
                  placeholder="Who will receive the order"
                  value={inputValue(form.recipient_name)}
                  onChange={(e) => {
                    set("recipient_name", e.target.value);
                    setErrors((p) => ({ ...p, recipient_name: null }));
                  }}
                />
                {nodeOf(errors.recipient_name && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.recipient_name)}</p>)}
              </Field>
              <Field label="Recipient Phone" required>
                <input
                  type="tel"
                  className={`${inputCls} ${errors.recipient_phone ? "border-rose-400 focus:ring-rose-100" : ""}`}
                  placeholder="01XXXXXXXXX"
                  value={inputValue(form.recipient_phone)}
                  onChange={(e) => {
                    set("recipient_phone", e.target.value);
                    setErrors((p) => ({ ...p, recipient_phone: null }));
                  }}
                />
                {nodeOf(errors.recipient_phone && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.recipient_phone)}</p>)}
              </Field>
            </div>
          )}
          {nodeOf(errors.general && <p className="text-xs text-rose-500 mb-4">{nodeOf(errors.general)}</p>)}

          <div className="h-px bg-slate-100 dark:bg-white/5 mb-5" />

          {/* Label selector */}
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Address Type Label
          </p>
          <div className={`flex gap-3 flex-wrap ${form.type === "other" || errors.type ? "mb-4" : "mb-8"}`}>
            {TYPES.map(({ key, icon, display }) => {
              const active = form.type === key;
              const taken = typeTaken(key);
              return (
                <button
                  key={key}
                  type="button"
                  disabled={taken}
                  title={taken ? takenMessage(key) : undefined}
                  onClick={() => {
                    set("type", key);
                    setErrors((p) => ({ ...p, type: null, label: null }));
                  }}
                  className={`flex items-center gap-2 border rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    active
                      ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 shadow-sm"
                      : "border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="text-base">{icon}</span>
                  {display}
                </button>
              );
            })}
          </div>
          {nodeOf(errors.type && <p className="text-xs text-rose-500 mb-4">{nodeOf(errors.type)}</p>)}
          {form.type === "other" && (
            <div className="mb-8">
              <Field label="Address Name" required>
                <input
                  className={`${inputCls} ${errors.label ? "border-rose-400 focus:ring-rose-100" : ""}`}
                  placeholder="e.g. Mom's house, Gym"
                  maxLength={LABEL_MAX}
                  value={form.label}
                  onChange={(e) => {
                    set("label", e.target.value);
                    setErrors((p) => ({ ...p, label: null }));
                  }}
                />
                {nodeOf(errors.label && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.label)}</p>)}
              </Field>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={handleClose}
              className="bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-600 dark:text-slate-300 font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saveLoading}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 active:scale-95 text-white font-bold text-xs uppercase tracking-widest px-7 py-2.5 rounded-xl shadow-md shadow-emerald-500/20 transition-all disabled:opacity-60 cursor-pointer"
            >
              {saveLoading ? "Saving..." : "Save Address"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
