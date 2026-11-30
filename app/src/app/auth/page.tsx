"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CAMPUS_FACULTIES } from "@/lib/constants";
import { isValidCampusEmail } from "@/lib/validation";

export default function AuthPage() {
  const router = useRouter();
  const {
    loginWithCampusEmail,
    registerWithCampusEmail,
    switchDemoUser,
    snapshot,
  } = useAppState();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [faculty, setFaculty] = useState<string>(CAMPUS_FACULTIES[0]);
  const [major, setMajor] = useState("Teknik Kimia");
  const [cohortYear, setCohortYear] = useState("2022");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidCampusEmail(email)) {
      setError("Gunakan email kampus resmi berakhiran .ac.id (contoh: nama@usu.ac.id).");
      return;
    }

    try {
      if (mode === "login") {
        loginWithCampusEmail(email);
      } else {
        if (!name.trim()) {
          setError("Nama lengkap wajib diisi.");
          return;
        }
        registerWithCampusEmail({
          name,
          email,
          faculty,
          major,
          cohortYear,
        });
      }
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk ke akun.");
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-white">
      <MobileHeader title="Masuk Kampus" backHref="/" />

      <main className="flex-1 space-y-6 px-5 py-6">
        <div className="rounded-2xl bg-teal-50 p-4 ring-1 ring-teal-200">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-teal-900">
                Verifikasi Email Kampus (.ac.id)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-teal-800">
                Cukup gunakan email kampus untuk memastikan seluruh peminjam dan pemilik barang berasal dari komunitas mahasiswa terverifikasi.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
              mode === "login"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
              mode === "register"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600"
            }`}
          >
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === "register" && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1 block text-sm font-semibold text-slate-800"
              >
                Nama Lengkap <span className="text-rose-600">*</span>
              </label>
              <input
                id="auth-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(null);
                }}
                placeholder="Contoh: Andi Pratama"
                className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-sm font-semibold text-slate-800"
            >
              Email Kampus (.ac.id) <span className="text-rose-600">*</span>
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              aria-describedby="auth-email-help"
              aria-invalid={error ? "true" : undefined}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              onBlur={() => {
                if (email && !isValidCampusEmail(email)) {
                  setError("Email harus berakhiran .ac.id.");
                }
              }}
              placeholder="nama@students.kampus.ac.id"
              className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
            <p id="auth-email-help" className="mt-1 text-xs text-slate-500">
              Wajib menggunakan domain universitas Indonesia (.ac.id).
            </p>
          </div>

          {mode === "register" && (
            <>
              <div>
                <label
                  htmlFor="auth-faculty"
                  className="mb-1 block text-sm font-semibold text-slate-800"
                >
                  Fakultas
                </label>
                <select
                  id="auth-faculty"
                  name="faculty"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {CAMPUS_FACULTIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="auth-major"
                    className="mb-1 block text-sm font-semibold text-slate-800"
                  >
                    Jurusan
                  </label>
                  <input
                    id="auth-major"
                    name="major"
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="auth-cohort"
                    className="mb-1 block text-sm font-semibold text-slate-800"
                  >
                    Angkatan
                  </label>
                  <select
                    id="auth-cohort"
                    name="cohortYear"
                    value={cohortYear}
                    onChange={(e) => setCohortYear(e.target.value)}
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  >
                    {["2020", "2021", "2022", "2023", "2024", "2025"].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}

          {error && (
            <p
              role="alert"
              aria-live="polite"
              className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 ring-1 ring-rose-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
          >
            {mode === "login" ? "Masuk dengan Email Kampus" : "Daftar & Verifikasi"}
          </button>
        </form>

        <section className="border-t border-slate-200 pt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Akun Demo Usability Testing
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Pilih akun mahasiswa siap pakai untuk langsung menguji alur peminjam atau pemilik barang.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2">
            {snapshot.users.slice(0, 2).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  switchDemoUser(u.id);
                  router.push("/");
                }}
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-left hover:bg-slate-50"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {u.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {u.email} • {u.major}
                  </div>
                </div>
                <span className="text-xs font-bold text-teal-700">Masuk →</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
