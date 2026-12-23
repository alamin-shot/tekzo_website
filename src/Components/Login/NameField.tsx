import { nodeOf } from "@/lib/render";
import type { useLogin } from "@/Components/Login/hooks/useLogin";

type NameFieldProps = Pick<
  ReturnType<typeof useLogin>,
  | "fields" | "handleChange" | "handleInvalid" | "handleInput"
> & {
  nameError: unknown;
};

export default function NameField({ fields, handleChange, handleInvalid, handleInput, nameError }: NameFieldProps) {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-500 text-sm ml-1">Your Name</label>
      <input
        name="name"
        type="text"
        required
        value={fields.name}
        onChange={handleChange}
        onInvalid={(e) => handleInvalid(e, "Name is required")}
        onInput={handleInput}
        className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 focus:outline outline-[#18c5a8] duration-200"
        placeholder="John Doe"
      />
      {nameError ? <p className="text-xs text-red-500">{nodeOf(nameError)}</p> : nodeOf(nameError)}
    </div>
  );
}
