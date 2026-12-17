import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import {
  LuAward,
  LuCalendar,
  LuLeaf,
  LuLogOut,
  LuMail,
  LuMapPin,
  LuPencil,
  LuScanSearch,
  LuTreePine,
  LuUserRound,
} from "react-icons/lu";
import { setMode } from "../../state/reducer/menu";
import { clearProfileStatus, logout } from "../../state/reducer/auth";
import { fetchScanStats } from "../../state/reducer/scans";
import { ecoLevel, formatKg, treesPerYear } from "../../lib/impact";
import AppFooter from "../../components/appComponents/footer";
import StatusMessage from "../../components/appComponents/statusMessage";
import EditProfileForm from "../../components/appComponents/editProfileForm";

function buildStats(stats) {
  return [
    { label: "Products scanned", value: stats.totalScans, icon: LuScanSearch },
    {
      label: "CO2e scanned",
      value: `${formatKg(stats.totalCarbonKg)} kg`,
      icon: LuLeaf,
    },
    {
      label: "Trees to absorb (1 yr)",
      value: treesPerYear(stats.totalCarbonKg),
      icon: LuTreePine,
    },
    {
      label: "Average eco-score",
      value: stats.averageScore === null ? "-" : `${stats.averageScore}/100`,
      icon: LuAward,
    },
  ];
}

function formatMemberSince(createdAt) {
  if (!createdAt) return "-";
  return new Date(createdAt).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.auth.user);
  const {
    data: stats,
    status,
    error,
  } = useSelector((store) => store.scans.stats);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(fetchScanStats());
  }, [dispatch]);

  // The /app route loader guarantees a user, but guard against a logout in progress
  if (!user) return null;

  const details = [
    { label: "Name", value: user.name, icon: LuUserRound },
    { label: "Email", value: user.email, icon: LuMail },
    { label: "Location", value: user.location || "Not set", icon: LuMapPin },
    {
      label: "Member since",
      value: formatMemberSince(user.createdAt),
      icon: LuCalendar,
    },
  ];

  const startEditing = () => {
    dispatch(clearProfileStatus());
    setIsEditing(true);
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setMode("login"));
    navigate("/auth", { replace: true });
  };

  return (
    <div className="flex flex-col gap-5 text-black">
      <div>
        <p className="text-xl font-Mon md:text-3xl font-bold text-green-900">
          Your Profile
        </p>
        <p className="text-xs md:text-lg font-Inter text-gray-600">
          Manage your account and see the impact of your sustainable choices.
        </p>
      </div>

      <section className="flex flex-col items-center gap-5 rounded-2xl bg-white/70 p-6 shadow-sm sm:flex-row sm:items-center md:p-8">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary font-Mon text-2xl font-bold text-lime-200 shadow-md">
          {getInitials(user.name)}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="font-Mon text-xl font-bold text-emerald-950 md:text-2xl">
            {user.name}
          </p>
          <p className="text-sm text-slate-500">{user.email}</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-lime-300 px-3 py-1 text-xs font-semibold text-emerald-950">
            <LuAward size={14} />
            {stats ? ecoLevel(stats.totalScans) : "..."}
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 active:scale-[0.98] sm:w-auto"
        >
          <LuLogOut size={17} />
          Log out
        </button>
      </section>

      {!stats ? (
        <StatusMessage
          status={status}
          error={error}
          onRetry={() => dispatch(fetchScanStats())}
        />
      ) : (
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {buildStats(stats).map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col gap-3 rounded-2xl bg-white/70 p-4 shadow-sm md:p-5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-t text-primary">
                <Icon size={20} />
              </span>
              <div>
                <p className="font-Mon text-lg font-bold text-green-600 md:text-2xl">
                  {value}
                </p>
                <p className="text-xs text-slate-500 md:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="rounded-2xl bg-white/70 p-6 shadow-sm md:p-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-Mon text-lg font-bold text-emerald-950">
            {isEditing ? "Edit profile" : "Account details"}
          </h3>
          {!isEditing && (
            <button
              type="button"
              onClick={startEditing}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-t"
            >
              <LuPencil size={15} />
              Edit
            </button>
          )}
        </div>
        {isEditing ? (
          <EditProfileForm user={user} onDone={() => setIsEditing(false)} />
        ) : (
          <ul className="divide-y divide-slate-200">
            {details.map(({ label, value, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 py-3 text-sm first:pt-0 last:pb-0"
              >
                <Icon className="shrink-0 text-primary" size={18} />
                <span className="w-28 shrink-0 text-slate-500">{label}</span>
                <span className="truncate font-medium text-slate-800">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <AppFooter />
    </div>
  );
}
