import { use } from "react";
import profileData from "@profile-data";
import { ProfileData } from "../types/profile-data.types";

// Declare the global variable for TypeScript
declare const __USE_EXAMPLE_DATA__: boolean;

// "@profile-data" resolves to the example or real data file (see vite.config.ts)
const profileDataPromise = Promise.resolve(profileData);

/**
 * A hook that provides access to the profile data
 * Uses React 19's `use` hook for handling the Promise
 * Automatically switches between real and example data based on build mode
 */
export const useProfileData = (): { data: ProfileData; isUsingExampleData: boolean } => {
  return {
    data: use(profileDataPromise),
    // Expose whether we're using example data for debugging purposes
    isUsingExampleData: __USE_EXAMPLE_DATA__ || false
  };
};
