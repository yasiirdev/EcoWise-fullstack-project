import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import FormError from "../../auth/FormError";
import { updateProfile } from "../../state/reducer/auth";

const inputClass =
  "w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";

export default function EditProfileForm({ user, onDone }) {
  const dispatch = useDispatch();
  const { status, error } = useSelector((store) => store.auth.profile);
  const [name, setName] = useState(user.name);
  const [location, setLocation] = useState(user.location ?? "");
  const isSaving = status === "loading";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(
      updateProfile({ name: name.trim(), location: location.trim() }),
    );
    if (updateProfile.fulfilled.match(result)) onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormError message={error} />
      <label htmlFor="profile-name" className="block space-y-1.5">
        <span className="text-xs font-semibold text-slate-500">Full name</span>
        <input
          id="profile-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
          className={inputClass}
        />
      </label>
      <label htmlFor="profile-location" className="block space-y-1.5">
        <span className="text-xs font-semibold text-slate-500">
          Location <span className="font-normal">(optional)</span>
        </span>
        <input
          id="profile-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Lahore, Pakistan"
          autoComplete="address-level2"
          maxLength={120}
          className={inputClass}
        />
      </label>
      <p className="text-xs text-slate-500">
        Email can&apos;t be changed here.
      </p>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onDone}
          disabled={isSaving}
          className="rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
