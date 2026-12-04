import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface Achievement {
  metric: string;
  value: number | null;
}

interface AchievementsState {
  achievements: Achievement[];
  loading: boolean;
  error: string | null;
}

const initialState: AchievementsState = {
  achievements: [
    { metric: "years Coding Exp.", value: new Date().getFullYear() - 2018 },
    { metric: "GitHub repos", value: 0 },
    { metric: "Commits this week", value: null },
    { metric: "LeetCode Contest Rating", value: null },
  ],
  loading: false,
  error: null,
};

interface GitHubRepo {
  name: string;
  [key: string]: any;
}

export const fetchContestRating = createAsyncThunk<number | null, void>(
  'achievements/fetchContestRating',
  async () => {
    try {
      const response = await fetch('/api/leetcode-stats', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data: { rating?: number | null } = await response.json();
      return typeof data.rating === 'number' ? data.rating : null;
    } catch (error) {
      console.error('Error fetching contest rating:', error);
      return null;
    }
  }
);

export const fetchGithubRepoNum = createAsyncThunk<number, void>(
  'achievements/fetchGithubRepoNum',
  async () => {
    try {
      const response = await fetch("https://api.github.com/users/wei4r/repos");
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data: GitHubRepo[] = await response.json();
      return data.length;
    } catch (error) {
      console.error('Error fetching GitHub repo number:', error);
      return 0;
    }
  }
);

export const fetchCommitsThisWeek = createAsyncThunk<number | null, void>(
  'achievements/fetchCommitsThisWeek',
  async () => {
    try {
      const response = await fetch('/api/github-stats', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data: { commits?: number | null } = await response.json();
      return typeof data.commits === 'number' ? data.commits : null;
    } catch (error) {
      console.error('Error fetching commits this week:', error);
      return null;
    }
  }
);

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContestRating.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContestRating.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.achievements.findIndex(
          (achievement) => achievement.metric === "LeetCode Contest Rating"
        );
        if (index !== -1) {
          state.achievements[index].value = action.payload;
        }
      })
      .addCase(fetchContestRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch contest rating';
      })
      .addCase(fetchGithubRepoNum.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGithubRepoNum.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.achievements.findIndex(
          (achievement) => achievement.metric === "GitHub repos"
        );
        if (index !== -1) {
          state.achievements[index].value = action.payload;
        }
      })
      .addCase(fetchGithubRepoNum.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch GitHub repos';
      })
      .addCase(fetchCommitsThisWeek.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommitsThisWeek.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.achievements.findIndex(
          (achievement) => achievement.metric === "Commits this week"
        );
        if (index !== -1) {
          state.achievements[index].value = action.payload;
        }
      })
      .addCase(fetchCommitsThisWeek.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch commits this week';
      });
  },
});

export const { setLoading, setError } = achievementsSlice.actions;
export default achievementsSlice.reducer;
export type { Achievement, AchievementsState };