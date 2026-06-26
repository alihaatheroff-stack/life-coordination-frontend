import { useMemo } from "react";

import { useQuery } from "@tanstack/react-query";

import {

  checkInApi,

  dashboardApi,

  goalsApi,

  isAuthenticated,

  journalApi,

} from "@/lib/api";

import { queryKeys } from "@/lib/queryKeys";

import { useProfileQuery } from "@/hooks/queries/useProfileQuery";



function moodToState(score: number): string {

  if (score >= 8) return "Thriving";

  if (score >= 6) return "Persevering";

  if (score >= 4) return "Neutral";

  if (score >= 2) return "Challenged";

  return "Neutral";

}



function extractListCount(data: {

  count?: number;

  total?: number;

  items?: unknown[];

}): number {

  if (typeof data.count === "number") return data.count;

  if (typeof data.total === "number") return data.total;

  return data.items?.length ?? 0;

}



export function formatGrowthStage(stage: string): string {

  return stage.replace(/_/g, " ").toUpperCase();

}



export function useCoordinatorSnapshot() {

  const enabled = isAuthenticated();



  const profileQuery = useProfileQuery(enabled);



  const journalCountQuery = useQuery({

    queryKey: queryKeys.journalCount,

    queryFn: async () => {

      const { data } = await journalApi.count();

      return extractListCount(

        (data ?? {}) as { count?: number; total?: number; items?: unknown[] }

      );

    },

    enabled,

  });



  const goalsCountQuery = useQuery({

    queryKey: queryKeys.goalsCount,

    queryFn: async () => {

      const { data } = await goalsApi.count();

      return extractListCount(

        (data ?? {}) as { count?: number; total?: number; items?: unknown[] }

      );

    },

    enabled,

  });



  const dashboardQuery = useQuery({

    queryKey: queryKeys.coordinatorDashboard,

    queryFn: async () => {

      const [maturityRes, statesRes, checkInRes] = await Promise.all([

        dashboardApi.getMaturity(),

        dashboardApi.getStates(),

        checkInApi.getDashboard(),

      ]);



      return {

        maturity: maturityRes.data as { overall_maturity?: number },

        states: (statesRes.data ?? {}) as Record<string, string>,

        checkIn: checkInRes.data as {

          count?: number;

          averages?: { mood?: number };

        },

      };

    },

    enabled,

  });



  const loading = profileQuery.isLoading || dashboardQuery.isLoading;



  const snapshot = useMemo(() => {

    const profile = profileQuery.data;

    const dashboard = dashboardQuery.data;

    const checkIn = dashboard?.checkIn;



    const journalCount = journalCountQuery.data ?? 0;

    const goalsCount = goalsCountQuery.data ?? 0;

    let entries = journalCount + goalsCount;

    let mood = 0;



    const ciCount = checkIn?.count ?? 0;

    entries += ciCount;

    if (ciCount > 0 && checkIn?.averages) {

      mood = checkIn.averages.mood ?? 0;

    }



    let stateLabel = "Neutral";

    let stage = "seedling";



    if (profile) {

      const demographics = (profile.demographics ?? {}) as Record<string, string>;

      const profileState = (

        demographics.currentState ??

        profile.currentState ??

        ""

      )

        .toString()

        .toLowerCase();



      if (profileState) {

        stateLabel = profileState.charAt(0).toUpperCase() + profileState.slice(1);

      } else if (mood > 0) {

        stateLabel = moodToState(mood);

      }



      stage = (profile.growthStage ?? "seedling").toString().toLowerCase();

    } else if (mood > 0) {

      stateLabel = moodToState(mood);

    }



    const maturity = Math.round(dashboard?.maturity?.overall_maturity ?? 0);

    const states = dashboard?.states ?? {};

    const nudges = Object.values(states).filter(

      (s) => s === "CHALLENGED" || s === "NEUTRAL"

    ).length;



    return {

      totalEntries: entries,

      stateLabel,

      maturityScore: maturity || 1,

      growthStage: stage,

      nudgeCount: nudges || 3,

      categoryCounts: {} as Record<string, number>,

      countsLoading: journalCountQuery.isLoading || goalsCountQuery.isLoading,

    };

  }, [

    profileQuery.data,

    dashboardQuery.data,

    journalCountQuery.data,

    journalCountQuery.isLoading,

    goalsCountQuery.data,

    goalsCountQuery.isLoading,

  ]);



  return { loading, ...snapshot };

}


