import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowRight, FiMail, FiUser } from "react-icons/fi";
import Field from "./Field";
import PasswordField from "./PasswordField";
import FormError from "./FormError";
import { useNavigate } from "react-router";
import { registerUser } from "../state/reducer/auth";

const MIN_PASSWORD_LENGTH = 8;

export default function Registor() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status, error } = useSelector((store) => store.auth);
  const [localError, setLocalError] = useState(null);
  const isLoading = status === "loading";

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";

  const HandlerSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = form.get("password");

    if (password !== form.get("confirmPassword")) {
      setLocalError("Passwords do not match");
      return;
    }
    setLocalError(null);

    const result = await dispatch(
      registerUser({
        name: form.get("name"),
        email: form.get("email"),
        password,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      navigate("/app/dashboard", { replace: true });
    }
  };

  return (
    <form onSubmit={HandlerSubmit} className="space-y-5">
      <FormError message={localError || error} />
      <Field
        label="Full name"
        name="name"
        placeholder="Your name"
        icon={FiUser}
        autoComplete="name"
        inputClass={inputClass}
        minLength={2}
        maxLength={100}
        required
      />
      <Field
        label="Email address"
        name="email"
        type="email"
        placeholder="you@example.com"
        icon={FiMail}
        autoComplete="email"
        inputClass={inputClass}
        required
      />
      <PasswordField
        label="Password"
        name="password"
        placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
        autoComplete="new-password"
        inputClass={inputClass}
        minLength={MIN_PASSWORD_LENGTH}
        required
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        placeholder="Repeat your password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        required
        inputClass={inputClass}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="group mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-800 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-700 hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Creating account..." : "Create my account"}
        <FiArrowRight
          className="transition-transform group-hover:translate-x-1"
          size={17}
        />
      </button>
    </form>
  );
}
