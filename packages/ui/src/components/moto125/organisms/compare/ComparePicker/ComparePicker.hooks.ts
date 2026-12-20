import * as React from "react";
import {
  compareTypes,
  filterCompareMotos,
  groupCompareTypes,
  sortCompareCandidates,
} from "../../../../../utils/compare/catalog.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import { NO_TYPES } from "./ComparePicker.constants.js";
import type {
  ComparePickerProps,
  LoadCompareMotos,
} from "./ComparePicker.type.js";

/** Lists already loaded: opening the picker again does not load anything. */
const loadedLists = new WeakMap<LoadCompareMotos, CompareMoto[]>();

/** Catalog on mount, with retry. */
export function useCompareCatalog(loadMotos: LoadCompareMotos) {
  const [motos, setMotos] = React.useState<CompareMoto[] | null>(
    () => loadedLists.get(loadMotos) ?? null,
  );
  const [error, setError] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    if (loadedLists.has(loadMotos)) return;
    let current = true;
    setError(false);
    loadMotos().then(
      (list) => {
        loadedLists.set(loadMotos, list);
        if (current) setMotos(list);
      },
      () => current && setError(true),
    );
    return () => {
      current = false;
    };
  }, [loadMotos, attempt]);

  return { motos, error, retry: () => setAttempt((n) => n + 1) };
}

/** Search, class, type and brand filters over the motos still available. */
export function useCompareFilters(
  motos: CompareMoto[] | null,
  {
    selected,
    initialType,
    types: knownTypes = NO_TYPES,
  }: Pick<ComparePickerProps, "selected" | "initialType" | "types">,
) {
  const reference = selected[0];
  const start = initialType ?? reference?.type;
  const [query, setQueryState] = React.useState("");
  const [chosenCategory, setCategoryState] = React.useState(start?.category);
  const [typeSlug, setTypeSlug] = React.useState(start?.slug);
  const [brand, setBrand] = React.useState<string>();

  const available = React.useMemo(() => {
    const taken = new Set(selected.map((moto) => moto.id));
    return (motos ?? []).filter((moto) => !taken.has(moto.id));
  }, [motos, selected]);
  const allTypes = React.useMemo(
    () => (motos ? compareTypes(available) : knownTypes),
    [motos, available, knownTypes],
  );
  const categories = React.useMemo(
    () => groupCompareTypes(allTypes).map((group) => group.category),
    [allTypes],
  );
  const category = chosenCategory ?? categories[0];
  const matches = React.useMemo(
    () => filterCompareMotos(available, { query, category, typeSlug }),
    [available, query, category, typeSlug],
  );
  const results = React.useMemo(
    () =>
      sortCompareCandidates(
        brand ? matches.filter((moto) => moto.brand === brand) : matches,
        reference,
      ),
    [matches, brand, reference],
  );
  // One entry per brand, with its logo.
  const brands = React.useMemo(
    () =>
      [...new Map(matches.map((moto) => [moto.brand, moto])).values()].sort(
        (a, b) => a.brand.localeCompare(b.brand, "es"),
      ),
    [matches],
  );
  const types = allTypes.filter((type) => type.category === category);

  return {
    query,
    categories,
    category,
    typeSlug,
    brand,
    results,
    brands,
    types,
    filtered: Boolean(query || typeSlug || brand),
    setQuery: (value: string) => {
      setQueryState(value);
      setBrand(undefined);
    },
    setCategory: (value: string) => {
      setCategoryState(value);
      setTypeSlug(undefined);
      setBrand(undefined);
      setQueryState("");
    },
    toggleType: (slug: string) => {
      setTypeSlug((current) => (current === slug ? undefined : slug));
      setBrand(undefined);
    },
    toggleBrand: (name: string) =>
      setBrand((current) => (current === name ? undefined : name)),
    clear: () => {
      setQueryState("");
      setTypeSlug(undefined);
      setBrand(undefined);
    },
  };
}
