import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { MapPin, Pencil, Shuffle, X } from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import { completeOnboarding } from "../lib/api";
import { LANGUAGES } from "../constants";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { LanguageBadge } from "../components/users/LanguageBadge";
import { Field, Input, Select, Textarea } from "../components/ui/Input";
import PageLoader from "../components/PageLoader";

const AVATAR_STYLES = ["shapes", "skyline", "glass", "planets", "constellation"];

const ProfilePage = () => {
  const { authUser, isLoading } = useAuthUser();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);

  const startEditing = () => {
    setForm({
      fullName: authUser?.fullName ?? "",
      bio: authUser?.bio ?? "",
      nativeLanguage: authUser?.nativeLanguage ?? "",
      learningLanguage: authUser?.learningLanguage ?? "",
      location: authUser?.location ?? "",
      profilePic: authUser?.profilePic ?? "",
    });
    setEditing(true);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
      toast.success("Profile updated.");
      setEditing(false);
    },
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Could not save changes."),
  });

  if (isLoading) return <PageLoader />;
  if (!authUser) return null;

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const randomAvatar = () => {
    const style = AVATAR_STYLES[Math.floor(Math.random() * AVATAR_STYLES.length)];
    setForm((current) => ({
      ...current,
      profilePic: `https://api.dicebear.com/9.x/${style}/svg?seed=${Math.floor(
        Math.random() * 1000,
      )}&size=256`,
    }));
  };

  return (
    <div className="page-container max-w-2xl space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-h1">Profile</h1>
          <p className="mt-1 text-body text-content-secondary">
            How other learners see you.
          </p>
        </div>
        {!editing && (
          <Button variant="outline" size="sm" onClick={startEditing}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit
          </Button>
        )}
      </header>

      <section className="surface-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {editing ? (
            <div className="flex items-center gap-3">
              <img
                src={form.profilePic}
                alt="Profile preview"
                className="size-20 rounded-full border border-border object-cover"
              />
              <Button type="button" variant="outline" size="sm" onClick={randomAvatar}>
                <Shuffle className="size-4" aria-hidden="true" />
                New avatar
              </Button>
            </div>
          ) : (
            <Avatar
              src={authUser.profilePic}
              name={authUser.fullName}
              size="xl"
            />
          )}

          <div className="min-w-0">
            <h2 className="text-h2">{authUser.fullName}</h2>
            <p className="text-body text-content-secondary">{authUser.email}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <LanguageBadge language={authUser.nativeLanguage} kind="native" />
              <LanguageBadge
                language={authUser.learningLanguage}
                kind="learning"
              />
              {authUser.isOnboarded && <Badge variant="success" size="sm">Onboarded</Badge>}
            </div>
          </div>
        </div>

        {authUser.bio && !editing && (
          <p className="mt-4 border-t border-border pt-4 text-body text-content-secondary">
            {authUser.bio}
          </p>
        )}
        {authUser.location && !editing && (
          <p className="mt-2 flex items-center gap-1.5 text-caption text-content-secondary">
            <MapPin className="size-3.5" aria-hidden="true" />
            {authUser.location}
          </p>
        )}
      </section>

      {editing && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            mutate(form);
          }}
          className="surface-card space-y-4 p-5 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-h3">Edit details</h2>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setEditing(false)}
              aria-label="Cancel editing"
            >
              <X className="size-4" />
            </Button>
          </div>

          <Field label="Full name" htmlFor="profile-name">
            <Input
              id="profile-name"
              value={form.fullName}
              onChange={update("fullName")}
              required
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Native language" htmlFor="profile-native">
              <Select
                id="profile-native"
                value={form.nativeLanguage}
                onChange={update("nativeLanguage")}
                required
              >
                <option value="">Select a language</option>
                {LANGUAGES.map((language) => (
                  <option key={language} value={language.toLowerCase()}>
                    {language}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Learning" htmlFor="profile-learning">
              <Select
                id="profile-learning"
                value={form.learningLanguage}
                onChange={update("learningLanguage")}
                required
              >
                <option value="">Select a language</option>
                {LANGUAGES.map((language) => (
                  <option key={language} value={language.toLowerCase()}>
                    {language}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <Field label="Location" htmlFor="profile-location">
            <Input
              id="profile-location"
              value={form.location}
              onChange={update("location")}
              required
            />
          </Field>

          <Field label="Bio" htmlFor="profile-bio">
            <Textarea
              id="profile-bio"
              value={form.bio}
              onChange={update("bio")}
              maxLength={280}
              required
            />
          </Field>

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={isPending}>
              {isPending ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </form>
      )}

      <p className="text-caption text-content-secondary">
        Email addresses can't be changed from the app yet.
      </p>
    </div>
  );
};

export default ProfilePage;
