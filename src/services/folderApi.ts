/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "./baseApi";

export interface Folder {
  _id: string;
  name: string;
}

export const folderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFolders: builder.query<{ folders: Folder[]; success: boolean }, void>({
      query: () => "/folders",
      providesTags: ["Folders"],
    }),

    getFolderByFolderId: builder.query({
      query: (folderId) => `/items/folder/${folderId}`,
      providesTags: ["Folders"],
    }),

    createFolder: builder.mutation<any, { name: string }>({
      query: (body) => ({
        url: "/folders",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Folders"],
    }),

    createFileItem: builder.mutation<any, FormData>({
      query: (body) => ({
        url: "/items/file",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Folders"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetFoldersQuery,
  useCreateFolderMutation,
  useGetFolderByFolderIdQuery,
  useCreateFileItemMutation,
} = folderApi;
