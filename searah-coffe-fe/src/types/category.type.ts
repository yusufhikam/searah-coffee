export interface CategoryType {
  id: number;
  name: string;
  slug: string;
  parent_id: number | null;
  children?: CategoryType[];
  parent?: CategoryType;
}

export type CategoryResponseType = {
  success: boolean;
  message: string;
  data: CategoryType[];
};
