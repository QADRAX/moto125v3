import { DEFAULT_PAGE_SIZE_OPTIONS } from "../Pagination/Pagination.constants.js";

export const PAGINATION_PAGE_SIZE_DEFAULT_OPTIONS = DEFAULT_PAGE_SIZE_OPTIONS;

export const PAGINATION_PAGE_SIZE_DEFAULT_LABELS = {
  pageSize: "Per page",
  pageSizeValue: "{size} per page",
} as const;

export const PAGINATION_PAGE_SIZE_EXCLUSIVE_ID = "pagination-page-size";
