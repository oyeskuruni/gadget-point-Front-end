// src/hooks/useProfile.js
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import useAuth from "./useAuth";

// Cache key e user id thake: ek user logout kore onno user login korle purono user er profile kokhono dekha jabe na
const profileKey = (userId) => ["profile", userId];

// tomar user object e id "_id" ba "id" je naam-ei thakuk kaj korbe
const getUserId = (user) => user?._id || user?.id;

export function useProfile() {
    const { user } = useAuth();
    const userId = getUserId(user);

    return useQuery({
        queryKey: profileKey(userId),
        queryFn: async () => (await api.get("/users/me")).data.data,
        enabled: Boolean(userId), // login na thakle request-i jabe na
    });
}

// Shob mutation backend theke updated user (addresses shoho) fere pay, tai cache sheta diye replace kori
function useProfileMutation(mutationFn, { syncAuth = false } = {}) {
    const queryClient = useQueryClient();
    const { user, updateUser } = useAuth(); // tomar AuthContext e updateUser na thakle ekhane kichu hobe na, kono error o na

    return useMutation({
        mutationFn,
        onSuccess: (res) => {
            if (!res?.data) return;
            queryClient.setQueryData(profileKey(getUserId(user)), res.data);
            if (syncAuth) updateUser?.({ name: res.data.name, phone: res.data.phone }); // navbar er "Hi, name" update hobe
        },
    });
}

export const useUpdateProfile = () =>
    useProfileMutation((body) => api.put("/users/me", body).then((r) => r.data), { syncAuth: true });

export const useChangePassword = () =>
    useMutation({
        mutationFn: (body) => api.put("/users/me/password", body).then((r) => r.data),
    });

// id thakle update, na thakle notun address
export const useSaveAddress = () =>
    useProfileMutation(({ id, data }) =>
        (id ? api.put(`/users/me/addresses/${id}`, data) : api.post("/users/me/addresses", data)).then((r) => r.data)
    );

export const useDeleteAddress = () =>
    useProfileMutation((id) => api.delete(`/users/me/addresses/${id}`).then((r) => r.data));