import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarCheck, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "./button";
import { useCreateReservation } from "@workspace/api-client-react";

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReserveModal({ isOpen, onClose }: ReserveModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });

  const { mutate: createReservation, isPending } = useCreateReservation({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        setError(null);
      },
      onError: () => {
        setError("Something went wrong. Please try again.");
      },
    },
  });

  const today = new Date().toISOString().split("T")[0];

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    createReservation({
      data: {
        name: form.name,
        phone: form.phone,
        date: form.date,
        time: form.time,
        guests: parseInt(form.guests, 10) || 2,
      },
    });
  }

  function handleClose() {
    setSubmitted(false);
    setError(null);
    setForm({ name: "", phone: "", date: "", time: "", guests: "2" });
    onClose();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <div className="fixed inset-0 z-[201] flex items-center justify-center px-4">
            <motion.div
              className="relative w-full max-w-md glass-panel rounded-3xl p-8 shadow-2xl bg-white/80 dark:bg-black/70"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-2xl bg-primary/15 flex items-center justify-center">
                        <CalendarCheck className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-serif font-bold text-xl text-foreground">Reserve a Table</h2>
                        <p className="text-xs text-muted-foreground">We'll confirm within 30 minutes</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-1.5">
                          Your Name
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Aanya Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-white/60 dark:bg-black/30 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-1.5">
                          Phone Number
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-white/60 dark:bg-black/30 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-1.5">
                            Date
                          </label>
                          <input
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                            type="date"
                            min={today}
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white/60 dark:bg-black/30 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-1.5">
                            Time
                          </label>
                          <select
                            name="time"
                            value={form.time}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white/60 dark:bg-black/30 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                          >
                            <option value="">Pick</option>
                            {["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM"].map(t => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide block mb-1.5">
                          Number of Guests
                        </label>
                        <select
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-white/60 dark:bg-black/30 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                        >
                          {["1","2","3","4","5","6","7","8"].map(n => (
                            <option key={n} value={n}>{n} {n === "1" ? "guest" : "guests"}</option>
                          ))}
                        </select>
                      </div>

                      {error && (
                        <p className="text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-xl">
                          {error}
                        </p>
                      )}

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          type="submit"
                          disabled={isPending}
                          className="w-full rounded-xl h-12 text-base font-medium shadow-md mt-2 gap-2"
                        >
                          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                          {isPending ? "Saving..." : "Confirm Reservation"}
                        </Button>
                      </motion.div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircle className="h-8 w-8 text-emerald-500" />
                    </motion.div>
                    <h3 className="font-serif font-bold text-xl text-foreground mb-2">You're all set!</h3>
                    <p className="text-muted-foreground text-sm mb-1">
                      Table for <strong>{form.guests}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong>
                    </p>
                    <p className="text-muted-foreground text-sm mb-6">
                      We'll confirm your booking at <strong>{form.phone}</strong> shortly.
                    </p>
                    <Button onClick={handleClose} variant="outline" className="rounded-xl px-8">
                      Done
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
