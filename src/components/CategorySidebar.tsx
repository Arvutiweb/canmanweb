'use client';

import React, { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProductFilterOptions, normalizeProductCondition } from '../lib/productFilters';
import { getMainCategoryName } from '../lib/productCategories';
import { getSortedCategoryNames, getCategoryMeta } from '../lib/categoryOrder';
import type { Condition } from '../types';

const safeLower = (value: unknown) => String(value || '').toLowerCase();

interface CategorySidebarProps {
  selectedL1: string | null;
  selectedL2: string | null;
  selectedL3: string | null;
  onSelectCategory: (level1: string | null, level2: string | null, level3: string | null) => void;
  defaultCategory: string | null;
  onSetDefaultCategory: (category: string) => void;
  products: any[];
  minPrice: number;
  maxPrice: number;
  setMinPrice: (value: number) => void;
  setMaxPrice: (value: number) => void;
  processorFilter: string;
  setProcessorFilter: (value: string) => void;
  memoryFilter: string;
  setMemoryFilter: (value: string) => void;
  diskFilter: string;
  setDiskFilter: (value: string) => void;
  operatingSystemFilter: string;
  setOperatingSystemFilter: (value: string) => void;
  conditionFilter: Condition | 'all';
  setConditionFilter: (value: Condition | 'all') => void;
}

export function CategorySidebar({
  selectedL1,
  selectedL2,
  selectedL3,
  onSelectCategory,
  defaultCategory,
  onSetDefaultCategory,
  products,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  processorFilter,
  setProcessorFilter,
  memoryFilter,
  setMemoryFilter,
  diskFilter,
  setDiskFilter,
  operatingSystemFilter,
  setOperatingSystemFilter,
  conditionFilter,
  setConditionFilter,
}: CategorySidebarProps) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { t, lang } = useLanguage();

  const grouped = useMemo(() => {
    const map = new Map<string, {
      count: number;
      subs: Map<string, { count: number; thirds: Map<string, number> }>;
    }>();
    (products || []).forEach((product) => {
      const baseL1 = getMainCategoryName(product);
      const rawL2 = String(product.categoryL2 || product.subCategory || product.categoryPath?.[1] || '').trim();
      const rawL3 = String(product.categoryL3 || product.sub2Category || product.categoryPath?.[2] || '').trim();
      let generation: string | null = null;
      if (baseL1 === 'Desktop kasutatud') {
        const rawL1 = String(product.categoryL1 || product.topCategory || product.categoryPath?.[0] || product.category || '').trim();
        if (rawL1.includes(',')) generation = rawL1.split(',')[1]?.trim() || null;
        if (!generation && rawL2 && /\d+-gen/i.test(rawL2)) generation = rawL2;
      }

      if (!map.has(baseL1)) map.set(baseL1, { count: 0, subs: new Map() });
      const category = map.get(baseL1)!;
      category.count++;
      const subcategory = generation || rawL2;
      if (!subcategory) return;
      if (!category.subs.has(subcategory)) {
        category.subs.set(subcategory, { count: 0, thirds: new Map() });
      }
      const sub = category.subs.get(subcategory)!;
      sub.count++;
      if (rawL3) sub.thirds.set(rawL3, (sub.thirds.get(rawL3) || 0) + 1);
    });
    return map;
  }, [products]);

  const filterOptions = useMemo(() => {
    return {
      processors: getProductFilterOptions(products, 'cpu'),
      memories: getProductFilterOptions(products, 'ram'),
      disks: getProductFilterOptions(products, 'storage'),
      operatingSystems: getProductFilterOptions(products, 'os'),
      conditions: Array.from(new Set(
        (products || []).map((product) => normalizeProductCondition(product.condition)).filter(Boolean)
      )).sort(),
    };
  }, [products]);

  const renderSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: string[],
  ) => (
    <label className="block text-xs font-medium text-stone-600">
      <span className="mb-1 block">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 outline-none transition focus:border-[#5c4720] focus:ring-2 focus:ring-[#d99b26]/20"
      >
        <option value="">{t('filter_all')}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option === 'Kasutatud' && lang === 'en' ? 'Used' : option === 'Uus' && lang === 'en' ? 'New' : option}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="space-y-1">
      <section className="rounded-2xl border border-stone-100 bg-white p-2 shadow-sm">
        <div className="space-y-1">
          <button
            onClick={() => {
              setOpen({});
              onSelectCategory(null, null, null);
            }}
            className={`flex w-full justify-between rounded-xl px-2 py-1.5 text-left text-xs ${!selectedL1 ? 'bg-[#5c4720] text-white' : 'hover:bg-stone-50'}`}
          >
            <span>{lang === 'en' ? 'All categories' : 'Kõik kategooriad'}</span>
            <span className="text-[10px]">{products?.length || 0}</span>
          </button>
          {getSortedCategoryNames(Array.from(grouped.keys())).map((base, index) => {
            const data = grouped.get(base)!;
            const isActive = safeLower(selectedL1) === safeLower(base);
            const isOpen = open[base] ?? isActive;
            const meta = getCategoryMeta(base);
            const highlightStyle = meta.highlight
              ? `border border-[${meta.color || '#d99b26'}]/30 ${meta.color ? `bg-[${meta.color}]/10` : ''}`
              : '';
            return (
              <div key={base} className={index === 0 ? 'mt-1' : ''}>
                <div className={`flex items-center ${highlightStyle}`}>
                  <button
                    onClick={() => {
                      setOpen((current) => ({ ...current, [base]: !current[base] }));
                      onSelectCategory(base, null, null);
                    }}
                    className={`flex min-w-0 flex-1 justify-between rounded-xl px-2 py-1.5 text-left text-xs font-semibold ${isActive ? 'bg-[#d99b26]/15 text-[#5c4720]' : 'hover:bg-stone-50'}`}
                  >
                    <span className="flex items-center gap-0.5 truncate">
                      {meta.highlight && <Star className="h-2.5 w-2.5 fill-[#5c4720]" />}
                      › {base}
                    </span>
                    <span className="ml-1 rounded-full bg-stone-100 px-1.5 text-[10px]">{data.count}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`${defaultCategory === base ? t('default_home_category') : t('set_default_home_category')}: ${base}`}
                    aria-pressed={defaultCategory === base}
                    title={defaultCategory === base ? t('default_home_category') : t('set_default_home_category')}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSetDefaultCategory(base);
                    }}
                    className="ml-0.5 rounded p-1.5 text-amber-500 transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <Star className={`h-3 w-3 ${defaultCategory === base ? 'fill-current' : ''}`} />
                  </button>
                </div>
                {isOpen && (
                  <div className="ml-3 mt-0.5 space-y-0.5 border-l-2 border-stone-100 pl-2">
                    {Array.from(data.subs.entries()).map(([sub, subData]) => (
                      <div key={sub}>
                        <button
                          onClick={() => onSelectCategory(base, sub, null)}
                          className={`flex w-full justify-between rounded-lg px-1.5 py-1 text-left text-xs ${safeLower(selectedL2) === safeLower(sub) && !selectedL3 ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-50'}`}
                        >
                          <span>{sub}</span>
                          <span className="text-[10px]">{subData.count}</span>
                        </button>
                        {subData.thirds.size > 0 && (
                          <div className="ml-2 border-l border-stone-100 pl-1">
                            {Array.from(subData.thirds.entries()).map(([third, count]) => (
                              <button
                                key={third}
                                onClick={() => onSelectCategory(base, sub, third)}
                                className={`flex w-full justify-between rounded-lg px-1 py-0.5 text-left text-[10px] ${safeLower(selectedL3) === safeLower(third) ? 'bg-[#d99b26]/15 text-[#5c4720]' : 'text-stone-500 hover:bg-stone-50'}`}
                              >
                                <span>{third}</span>
                                <span className="text-[10px]">{count}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-bold tracking-widest text-stone-800 uppercase">{t('filter_title')}</h3>
        <div className="space-y-4">
          <fieldset>
            <legend className="mb-1 text-xs font-medium text-stone-600">{t('filter_price')}</legend>
            <div className="grid grid-cols-2 gap-2">
              <label htmlFor="filter-min-price" className="text-[11px] text-stone-500">
                {t('filter_min_price')}
                <input
                  id="filter-min-price"
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(event) => setMinPrice(Number(event.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-stone-200 px-2.5 py-2 text-sm text-stone-800 outline-none focus:border-[#5c4720]"
                />
              </label>
              <label htmlFor="filter-max-price" className="text-[11px] text-stone-500">
                {t('filter_max_price')}
                <input
                  id="filter-max-price"
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-stone-200 px-2.5 py-2 text-sm text-stone-800 outline-none focus:border-[#5c4720]"
                />
              </label>
            </div>
          </fieldset>
          {renderSelect(t('filter_processor'), processorFilter, setProcessorFilter, filterOptions.processors)}
          {renderSelect(t('filter_memory'), memoryFilter, setMemoryFilter, filterOptions.memories)}
          {renderSelect(t('filter_disk'), diskFilter, setDiskFilter, filterOptions.disks)}
          {renderSelect(t('filter_operating_system'), operatingSystemFilter, setOperatingSystemFilter, filterOptions.operatingSystems)}
          {renderSelect(
            t('filter_condition'),
            conditionFilter === 'all' ? '' : conditionFilter,
            (value) => setConditionFilter(value === 'Kasutatud' || value === 'Uus' ? value : 'all'),
            filterOptions.conditions,
          )}
        </div>
      </section>
    </div>
  );
}
