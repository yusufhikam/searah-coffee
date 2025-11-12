type Props = { params: Record<string, string | number | undefined> };

export function buildQuery({ params }: Props) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, value.toString());
    }
  });

  return query.toString();
}
