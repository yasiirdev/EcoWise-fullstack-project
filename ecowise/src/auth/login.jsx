import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import Field from "./Field";
import PasswordField from "./PasswordField";
import FormError from "./FormError";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { loginUser } from "../state/reducer/auth";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status, error } = useSelector((store) => store.auth);
  const isLoading = status === "loading";

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";

  const HandlerSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const result = await dispatch(
      loginUser({
        email: form.get("email"),
        password: form.get("password"),
        remember: form.get("remember") === "on",
      }),
    );

    if (loginUser.fulfilled.match(result)) {
      navigate("/app/dashboard", { replace: true });
    }
  };

  return (
    <form onSubmit={HandlerSubmit} className="space-y-5">
      <FormError message={error} />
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
        placeholder="Enter your password"
        autoComplete="current-password"
        inputClass={inputClass}
        required
      />
      <div className="flex items-center justify-between pt-1 text-xs">
        <label className="flex cursor-pointer items-center gap-2 text-stone-500">
          <input
            type="checkbox"
            name="remember"
            className="h-4 w-4 rounded border-stone-300 accent-emerald-700"
          />{" "}
          Remember me
        </label>
        <button
          type="button"
          className="font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Forgot password?
        </button>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="group mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-800 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-700 hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Logging in..." : "Log in to EcoWise"}
        <FiArrowRight
          className="transition-transform group-hover:translate-x-1"
          size={17}
        />
      </button>
    </form>
  );
}
