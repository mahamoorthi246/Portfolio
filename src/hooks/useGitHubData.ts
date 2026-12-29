import { useEffect, useState } from 'react';
import { PERSONAL } from '../data/portfolio';
import type { GitHubRepo, GitHubUser } from '../types/github';

interface GitHubDataState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

const EXCLUDED_REPO_NAMES = new Set(['machinalq', 'sheguard', 'mahamoorthi246']);

export function useGitHubData(): GitHubDataState {
  const [state, setState] = useState<GitHubDataState>({
    user: null,
    repos: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PERSONAL.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${PERSONAL.githubUsername}/repos?sort=updated&per_page=100`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub profile request failed (${userRes.status})`);
        }

        const userData: GitHubUser = await userRes.json();
        let reposData: GitHubRepo[] = [];

        if (reposRes.ok) {
          const allRepos: GitHubRepo[] = await reposRes.json();
          reposData = allRepos
            .filter(
              (repo) =>
                !repo.fork && !EXCLUDED_REPO_NAMES.has(repo.name.toLowerCase())
            )
            .sort(
              (a, b) =>
                new Date(b.updated_at).getTime() -
                new Date(a.updated_at).getTime()
            );
        }

        if (!controller.signal.aborted) {
          setState({
            user: userData,
            repos: reposData,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          user: null,
          repos: [],
          loading: false,
          error:
            err instanceof Error
              ? err.message
              : 'Unable to load GitHub repositories right now.',
        });
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  return state;
}
