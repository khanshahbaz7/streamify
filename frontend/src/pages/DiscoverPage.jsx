import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { CheckCircle2, Search, UserPlus, Users } from "lucide-react";
import {
  useOutgoingFriendRequests,
  useRecommendedUsers,
  useSendFriendRequest,
} from "../hooks/useUsers";
import { LANGUAGES } from "../constants";
import { UserCard } from "../components/users/UserCard";
import { Button } from "../components/ui/Button";
import { CardSkeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { Input, Select } from "../components/ui/Input";

const languageOptions = LANGUAGES.map((language) => ({
  label: language,
  value: language.toLowerCase(),
}));

const DiscoverPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [native, setNative] = useState("");
  const [learning, setLearning] = useState("");

  const usersQuery = useRecommendedUsers();
  const outgoingQuery = useOutgoingFriendRequests();
  const { mutate: sendRequest, isPending } = useSendFriendRequest();

  const outgoingIds = useMemo(
    () => new Set((outgoingQuery.data ?? []).map((req) => req.recipient?._id)),
    [outgoingQuery.data],
  );

  const users = useMemo(() => usersQuery.data ?? [], [usersQuery.data]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return users.filter((user) => {
      if (term) {
        const haystack = `${user.fullName} ${user.location ?? ""}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      if (native && user.nativeLanguage?.toLowerCase() !== native) return false;
      if (learning && user.learningLanguage?.toLowerCase() !== learning)
        return false;
      return true;
    });
  }, [users, query, native, learning]);

  const hasFilters = Boolean(query || native || learning);

  return (
    <div className="page-container space-y-6">
      <header>
        <h1 className="text-h1">Discover</h1>
        <p className="mt-1 text-body text-content-secondary">
          Find learners who speak what you're studying — and are studying what
          you speak.
        </p>
      </header>

      <section className="surface-card space-y-3 p-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[3fr_1fr_1fr]">
          <div className="relative sm:col-span-2 xl:col-span-1">
            <label htmlFor="discover-search" className="sr-only">
              Search people by name or location
            </label>
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
              aria-hidden="true"
            />
            <Input
              id="discover-search"
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                const next = new URLSearchParams(searchParams);
                if (value) next.set("q", value);
                else next.delete("q");
                setSearchParams(next, { replace: true });
              }}
              placeholder="Search by name or location"
              className="pl-8"
            />
          </div>

          <div>
            <label htmlFor="filter-native" className="sr-only">
              Native language
            </label>
            <Select
              id="filter-native"
              value={native}
              onChange={(event) => setNative(event.target.value)}
            >
              <option value="">Any native language</option>
              {languageOptions.map((option) => (
                <option key={`native-${option.value}`} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="filter-learning" className="sr-only">
              Target language
            </label>
            <Select
              id="filter-learning"
              value={learning}
              onChange={(event) => setLearning(event.target.value)}
            >
              <option value="">Any target language</option>
              {languageOptions.map((option) => (
                <option key={`learning-${option.value}`} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-between text-caption text-content-secondary">
          <span>
            {usersQuery.isLoading
              ? "Loading people…"
              : `${filtered.length} ${filtered.length === 1 ? "person" : "people"}`}
          </span>
          {hasFilters && (
            <button
              type="button"
              className="text-accent-strong hover:underline"
              onClick={() => {
                setNative("");
                setLearning("");
                const next = new URLSearchParams(searchParams);
                next.delete("q");
                setSearchParams(next, { replace: true });
              }}
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {usersQuery.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : usersQuery.isError ? (
        <EmptyState
          icon={Users}
          title="Something went wrong"
          description="We couldn't load people right now."
          action={
            <Button variant="outline" onClick={() => usersQuery.refetch()}>
              Try again
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title={hasFilters ? "No one matches those filters" : "No one to discover yet"}
          description={
            hasFilters
              ? "Try widening your search or clearing the language filters."
              : "Once more learners join, they'll appear here."
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((user) => {
            const sent = outgoingIds.has(user._id);
            return (
              <UserCard
                key={user._id}
                user={user}
                action={
                  <Button
                    size="sm"
                    fullWidth
                    variant={sent ? "secondary" : "primary"}
                    disabled={sent || isPending}
                    onClick={() => sendRequest(user._id)}
                  >
                    {sent ? (
                      <>
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        Request sent
                      </>
                    ) : (
                      <>
                        <UserPlus className="size-4" aria-hidden="true" />
                        Add friend
                      </>
                    )}
                  </Button>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DiscoverPage;
