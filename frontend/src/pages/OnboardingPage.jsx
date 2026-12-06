import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Camera, Shuffle } from "lucide-react";
import { completeOnboarding } from "../lib/api";
import { LANGUAGES } from "../constants";
import useAuthUser from "../hooks/useAuthUser";
import { Button } from "../components/ui/Button";
import { Field, FormError, Input, Select, Textarea } from "../components/ui/Input";

const AVATAR_STYLES = ["shapes", "skyline", "glass", "planets", "constellation"];

const OnboardingPage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    fullName: authUser?.fullName || "",
    bio: authUser?.bio || "",
    nativeLanguage: authUser?.nativeLanguage || "",
    learningLanguage: authUser?.learningLanguage || "",
    location: authUser?.location || "",
    profilePic: authUser?.profilePic || "",
  });

  const { mutate, isPending, error } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: () => {
      toast.success("Profile set up — welcome to Streamify.");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Could not save your profile.");
    },
  });

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const randomAvatar = () => {
    const style = AVATAR_STYLES[Math.floor(Math.random() * AVATAR_STYLES.length)];
    const seed = Math.floor(Math.random() * 1000);
    setForm((current) => ({
      ...current,
      profilePic: `https://api.dicebear.com/9.x/${style}/svg?seed=${seed}&size=256`,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    mutate({
      ...form,
      fullName: form.fullName.trim(),
      location: form.location.trim(),
    });
  };

  const errorMessage =
    error?.response?.data?.message || error?.message || null;

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <p className="text-micro font-medium uppercase tracking-[0.14em] text-content-secondary">
            Step 2 of 2
          </p>
          <h1 className="mt-2 text-h1">Tell people how you learn</h1>
          <p className="mt-1.5 text-body text-content-secondary">
            This is how other learners will find you. You can change it any time
            from your profile.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="surface-card space-y-6 p-5 sm:p-6">
          <FormError>{errorMessage}</FormError>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
            {form.profilePic ? (
              <img
                src={form.profilePic}
                alt="Your profile preview"
                className="size-20 rounded-full border border-border object-cover"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full border border-dashed border-border bg-surface-secondary">
                <Camera
                  className="size-6 text-content-secondary"
                  aria-hidden="true"
                />
              </div>
            )}
            <div className="text-center sm:text-left">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={randomAvatar}
              >
                <Shuffle className="size-4" aria-hidden="true" />
                Generate avatar
              </Button>
              <p className="mt-1.5 text-caption text-content-secondary">
                Pick a fresh avatar whenever you like.
              </p>
            </div>
          </div>

          <Field label="Full name" htmlFor="onboarding-name">
            <Input
              id="onboarding-name"
              value={form.fullName}
              onChange={update("fullName")}
              placeholder="Your name"
              required
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Native language" htmlFor="onboarding-native">
              <Select
                id="onboarding-native"
                value={form.nativeLanguage}
                onChange={update("nativeLanguage")}
                required
              >
                <option value="">Select a language</option>
                {LANGUAGES.map((language) => (
                  <option key={`native-${language}`} value={language.toLowerCase()}>
                    {language}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Learning" htmlFor="onboarding-learning">
              <Select
                id="onboarding-learning"
                value={form.learningLanguage}
                onChange={update("learningLanguage")}
                required
              >
                <option value="">Select a language</option>
                {LANGUAGES.map((language) => (
                  <option
                    key={`learning-${language}`}
                    value={language.toLowerCase()}
                  >
                    {language}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <Field label="Location" htmlFor="onboarding-location">
            <Input
              id="onboarding-location"
              value={form.location}
              onChange={update("location")}
              placeholder="City, country"
              required
            />
          </Field>

          <Field
            label="Bio"
            htmlFor="onboarding-bio"
            hint="A sentence or two about what you want to practice."
          >
            <Textarea
              id="onboarding-bio"
              value={form.bio}
              onChange={update("bio")}
              placeholder="I'm learning Spanish for travel and would love to practice weekly."
              maxLength={280}
              required
            />
          </Field>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
            <p className="text-caption text-content-secondary">
              All fields are required for now.
            </p>
            <Button type="submit" loading={isPending}>
              {isPending ? "Saving…" : "Finish setup"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;
