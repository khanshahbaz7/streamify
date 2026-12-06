import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
} from "../lib/api";

const FIVE_MINUTES = 5 * 60 * 1000;

export const queryKeys = {
  friends: ["friends"],
  users: ["users"],
  outgoingRequests: ["outgoingFriendReqs"],
  friendRequests: ["friendRequests"],
};

export const useFriends = () =>
  useQuery({
    queryKey: queryKeys.friends,
    queryFn: getUserFriends,
    staleTime: FIVE_MINUTES,
  });

export const useRecommendedUsers = () =>
  useQuery({
    queryKey: queryKeys.users,
    queryFn: getRecommendedUsers,
    staleTime: FIVE_MINUTES,
  });

export const useOutgoingFriendRequests = () =>
  useQuery({
    queryKey: queryKeys.outgoingRequests,
    queryFn: getOutgoingFriendReqs,
    staleTime: FIVE_MINUTES,
  });

export const useFriendRequests = () =>
  useQuery({
    queryKey: queryKeys.friendRequests,
    queryFn: getFriendRequests,
    staleTime: 60 * 1000,
  });

export const useSendFriendRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.outgoingRequests });
    },
  });
};

export const useAcceptFriendRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acceptFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.friendRequests });
      queryClient.invalidateQueries({ queryKey: queryKeys.friends });
      queryClient.invalidateQueries({ queryKey: queryKeys.outgoingRequests });
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });
};
