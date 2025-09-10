"use client";

import { useState, useEffect } from 'react';
import { CompanyConfig, getCompanyConfig } from '@/config/company.config';

export function useCompanyConfig() {
  const [config, setConfig] = useState<CompanyConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const companyConfig = getCompanyConfig();
      setConfig(companyConfig);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load configuration');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateConfig = (newConfig: Partial<CompanyConfig>) => {
    if (config) {
      setConfig({ ...config, ...newConfig });
    }
  };

  return {
    config,
    loading,
    error,
    updateConfig,
  };
}

export default useCompanyConfig;