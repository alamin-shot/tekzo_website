"use client";

import Banner from "@/Components/ReuseableComponent/Banner";
import LoginPageAnimation from "@/Components/ReuseableComponent/LoginPage/LoginPageAnimation";
import LoginToggle from "@/Components/ReuseableComponent/LoginPage/LoginToggle";
import SocialLoginButtons from "./SocialLoginButtons";
import { nodeOf } from "@/lib/render";
import { useLogin } from "@/Components/Login/hooks/useLogin";
import NameForm from "@/Components/Login/NameForm";

const LoginPage = () => {
  const login = useLogin();
  const { isLogin, setIsLogin, state, redirectTo, emailError, phoneError } = login;

  return (
    <div>
      <Banner h1="Login" image={"/loginPage/contact-about-bg.webp"} title={isLogin ? "login account" : "register account"} />

      <div className="lg:max-w-[1100px] mx-auto lg:mt-12 lg:flex justify-between lg:bg-white lg:rounded-[40px] lg:shadow-2xl overflow-hidden transition-all duration-500">
        <LoginPageAnimation title={isLogin ? "login" : "register"}>
          <LoginToggle isLogin={isLogin} setIsLogin={setIsLogin} />
        </LoginPageAnimation>

        <div className="w-full lg:flex justify-center items-center pt-6 lg:py-0">
          <div className="bg-[#f3f2f7] lg:bg-white p-6 rounded-3xl lg:rounded-[45px] lg:w-[400px]">
            {state?.message ? (
              <div
                className={`mb-4 p-3 rounded-xl text-sm font-medium ${
                  state.success ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {nodeOf(state.message)}
              </div>
            ) : (
              nodeOf(state?.message)
            )}

            <NameForm login={login} emailError={emailError} phoneError={phoneError} />

            <SocialLoginButtons redirectTo={redirectTo} />

            {/*{isLogin && (*/}
            {/*    <>*/}
            {/*        <div className="flex items-center my-3">*/}
            {/*            <div className="grow border-t border-gray-300"></div>*/}
            {/*            <span className="shrink mx-4 text-gray-400 text-sm font-light uppercase tracking-wider">or</span>*/}
            {/*            <div className="grow border-t border-gray-300"></div>*/}
            {/*        </div>*/}
            {/*        <button*/}
            {/*            type="button"*/}
            {/*            onClick={handleGoogleLogin}*/}
            {/*            className="flex gap-1 justify-center items-center h-12 py-3 mt-2 w-full rounded-xl bg-white lg:border border-gray-300 active:scale-95 duration-200 font-semibold cursor-pointer"*/}
            {/*        >*/}
            {/*            <Image src={"/google-logo.png"} alt="google logo" width={200} height={200} className="w-8 h-8" />*/}
            {/*            <span className="text-gray-700">Login With Google</span>*/}
            {/*        </button>*/}
            {/*    </>*/}
            {/*)}*/}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
