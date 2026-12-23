import { useEffect, useMemo } from "react";
import { fieldsOf, isList, orList, requireString } from "@/lib/json";
import type { EmiBankCalc } from "@/types/props/product";
import type { useEmiModalContentState } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContentState";

interface UseEmiModalContentEffectsParams {
  emiModalContentState: ReturnType<typeof useEmiModalContentState>;
}

export function useEmiModalContentEffects({ emiModalContentState }: UseEmiModalContentEffectsParams) {
  const {
    setLoading, setRawBanks, setBanks, setSelectedBank, setError, customAmount, rawBanks,
    banks, search, selectedBank,
  } = emiModalContentState;

  // Fetch bank/tenure data once on mount
  useEffect(() => {
    const fetchBanks = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        const response = await fetch(`${baseUrl}/emi-list?amount=1000`, {
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
        const json: unknown = await response.json();
        // `data.data` threw for a null body; fieldsOf keeps that
        const list = fieldsOf(json).data;
        if (list && isList(list)) {
          setRawBanks(list);
          const bankNames = list.map((b) => fieldsOf(b).bank_name);
          setBanks(bankNames);
          setSelectedBank(bankNames[0] || "");
        } else {
          throw new Error("Invalid API response structure");
        }
        setError(null);
      } catch (err) {
        setError(fieldsOf(err).message);
      } finally {
        setLoading(false);
      }
    };
    fetchBanks();
  }, [setBanks, setError, setLoading, setRawBanks, setSelectedBank]);

  // Recalculate EMI locally when amount changes — no API call
  const calcAmount = Number(customAmount) > 0 ? Number(customAmount) : 0;

  const emiDataCalculated = useMemo(() => {
    if (!calcAmount) return [];
    return rawBanks.map((bank): EmiBankCalc => ({
      // `...bank` (Object.assign copies the same own enumerable properties)
      ...Object.assign({}, bank),
      // `(bank.installments || []).map` — throws for a null bank / non-array, as before
      installments: orList(fieldsOf(bank).installments).map((entry) => {
        const plan = fieldsOf(entry);
        // parseFloat / parseInt stringify their argument
        const rate = parseFloat(String(plan.charge_percent));
        const months = parseInt(String(plan.months));
        const totalPay = Math.round(calcAmount + (calcAmount * rate) / 100);
        const monthlyEmi = Math.round(totalPay / months);
        return {
          months,
          charge_percent: rate,
          monthly_emi: monthlyEmi,
          effective_cost: totalPay,
        };
      }),
    }));
  }, [rawBanks, calcAmount]);

  const filteredBanks = useMemo(() => {
    return banks.filter((bank) =>
      requireString(bank).toLowerCase().includes(search.toLowerCase()),
    );
  }, [banks, search]);

  // Get installments for selected bank
  const selectedBankData = useMemo(() => {
    return emiDataCalculated.find((item) => item.bank_name === selectedBank);
  }, [selectedBank, emiDataCalculated]);

  return { selectedBankData, filteredBanks };
}
