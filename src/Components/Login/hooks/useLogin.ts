import {
  useState,
  useRef,
  useActionState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
  type RefObject,
  type Dispatch,
  type SetStateAction,
} from "react";
import { useSearchParams } from "next/navigation";
import type { AuthFormFields } from "@/types/auth";
import { loginAction } from "@/Components/Login/actions/login.action";
import { registerAction } from "@/Components/Login/actions/register.action";
import { initialState } from "@/Components/Login/loginPage.data";
import { fieldError } from "@/Components/Login/loginPage.helpers";

export function useLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const [fields, setFields] = useState<AuthFormFields>({
    name: "",
    login: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const confirmPassRef = useRef<HTMLInputElement>(null);

  const [loginState, loginFormAction, isLoginPending] = useActionState(loginAction, initialState);
  const [registerState, registerFormAction, isRegisterPending] = useActionState(registerAction, initialState);

  const state = isLogin ? loginState : registerState;
  const formAction = isLogin ? loginFormAction : registerFormAction;
  const isPending = isLogin ? isLoginPending : isRegisterPending;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // (the handlers are attached to the inputs themselves, so currentTarget is
  // the same element as the old e.target)
  const handleInvalid = (e: FormEvent<HTMLInputElement>, msg: string) => e.currentTarget.setCustomValidity(msg);
  const handleInput = (e: FormEvent<HTMLInputElement>) => e.currentTarget.setCustomValidity("");

  const toggleVisibility = (e: MouseEvent<HTMLButtonElement>, ref: RefObject<HTMLInputElement | null>, setter: Dispatch<SetStateAction<boolean>>) => {
    e.preventDefault();
    if (ref.current) {
      const start = ref.current.selectionStart;
      const end = ref.current.selectionEnd;
      setter((prev) => !prev);
      setTimeout(() => {
        // `ref.current.setSelectionRange(…)` threw if the input had unmounted; kept.
        const input = ref.current;
        if (!input) throw new TypeError("Cannot read properties of null (reading 'setSelectionRange')");
        input.setSelectionRange(start, end);
        input.focus();
      }, 0);
    }
  };

  // Used only by the commented-out "Login With Google" button below (kept as-is).
  const handleGoogleLogin = () => {};

  const nameError = fieldError(state?.errors, "name");
  const emailError = fieldError(state?.errors, "email");
  const loginError = fieldError(state?.errors, "login");
  const phoneError = fieldError(state?.errors, "phone");
  const passwordError = fieldError(state?.errors, "password");

  return {
    isLogin, setIsLogin, state, formAction, redirectTo, fields, handleChange,
    handleInvalid, handleInput, nameError, loginError, emailError, phoneError, inputRef,
    showPassword, toggleVisibility, setShowPassword, passwordError, confirmPassRef,
    showConfirmPassword, setShowConfirmPassword, isPending,
  };
}
