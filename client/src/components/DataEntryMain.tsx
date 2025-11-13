import React, { useState } from 'react';
import axios from 'axios';

interface DataEntryMainProps {
  token: string;
}

const DataEntryMain: React.FC<DataEntryMainProps> = ({ token }) => {
  const [formData, setFormData] = useState({
    fuel_type: 'Natural Gas',
    quantity: '',
    cost: '',
    scope: 1,
    category: 'Stationary Combustion',
    reporting_period: 'Q3 2024',
    mobile_combustion_fuel_type: 'Diesel',
    mobile_combustion_quantity: '',
    mobile_combustion_cost: '',
    fugitive_emissions_gas_type: 'Refrigerant',
    fugitive_emissions_quantity: '',
    fugitive_emissions_cost: '',
  });

  const {
    fuel_type,
    quantity,
    cost,
    mobile_combustion_fuel_type,
    mobile_combustion_quantity,
    mobile_combustion_cost,
    fugitive_emissions_gas_type,
    fugitive_emissions_quantity,
    fugitive_emissions_cost,
  } = formData;

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      const res = await axios.post('/api/emissions', formData, config);
      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* PageHeading */}
        <header className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
              Carbon Emissions Data Entry
            </h1>
            <p className="text-[#92c9a4] text-base font-normal leading-normal">
              Enter activity and spend data for the selected reporting period.
            </p>
          </div>
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#23482f] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#2d5c3d]">
            <span className="truncate">Download CSV Template</span>
          </button>
        </header>
        {/* TextField (Dropdown) */}
        <div className="mb-8">
          <label className="flex flex-col min-w-40 max-w-sm">
            <p className="text-white text-base font-medium leading-normal pb-2">Reporting Period</p>
            <select
              className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-14 placeholder:text-[#92c9a4] px-[15px] text-base font-normal leading-normal"
              name="reporting_period"
              value={formData.reporting_period}
              onChange={onChange}
            >
              <option value="Q3 2024">Q3 2024</option>
              <option value="Q2 2024">Q2 2024</option>
              <option value="Q1 2024">Q1 2024</option>
            </select>
          </label>
        </div>
        {/* Tabs */}
        <div className="pb-3 mb-6">
          <div className="flex border-b border-[#326744] gap-8">
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-white pb-[13px] pt-4"
              href="#"
            >
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">
                Scope 1 Emissions
              </p>
            </a>
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#92c9a4] pb-[13px] pt-4 hover:text-white"
              href="#"
            >
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Scope 2 Emissions</p>
            </a>
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#92c9a4] pb-[13px] pt-4 hover:text-white"
              href="#"
            >
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Scope 3 Emissions</p>
            </a>
          </div>
        </div>
        {/* Accordions & Form Fields */}
        <form onSubmit={onSubmit}>
          <div className="flex flex-col gap-4">
            <details
              className="flex flex-col rounded-lg border border-[#326744] bg-[#112217]/50 group"
              open
            >
              <summary className="flex cursor-pointer items-center justify-between gap-6 p-4">
                <p className="text-white text-base font-medium leading-normal">Stationary Combustion</p>
                <span className="material-symbols-outlined text-white group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="px-4 pb-4 border-t border-[#326744]">
                <p className="text-[#92c9a4] text-sm font-normal leading-normal pt-4 pb-4">
                  Enter data for fuels combusted in stationary equipment like boilers or furnaces.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Fuel Type</p>
                    <select
                      className="form-select flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4] px-[15px] text-sm"
                      name="fuel_type"
                      value={fuel_type}
                      onChange={onChange}
                    >
                      <option>Natural Gas</option>
                      <option>Diesel</option>
                    </select>
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">
                      Quantity (liters)
                    </p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 5000"
                      type="number"
                      name="quantity"
                      value={quantity}
                      onChange={onChange}
                    />
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Cost ($)</p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 7500.00"
                      type="number"
                      name="cost"
                      value={cost}
                      onChange={onChange}
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="mt-4 flex items-center gap-2 text-primary text-sm font-bold hover:text-primary/80"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  Add Another Entry
                </button>
              </div>
            </details>
            <details className="flex flex-col rounded-lg border border-[#326744] bg-[#112217]/50 group">
              <summary className="flex cursor-pointer items-center justify-between gap-6 p-4">
                <p className="text-white text-base font-medium leading-normal">Mobile Combustion</p>
                <span className="material-symbols-outlined text-white group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="px-4 pb-4 border-t border-[#326744]">
                <p className="text-[#92c9a4] text-sm font-normal leading-normal pt-4 pb-4">
                  Inputs for company-owned vehicles. For employee travel, use Scope 3.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Fuel Type</p>
                    <select
                      className="form-select flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4] px-[15px] text-sm"
                      name="mobile_combustion_fuel_type"
                      value={mobile_combustion_fuel_type}
                      onChange={onChange}
                    >
                      <option>Diesel</option>
                      <option>Gasoline</option>
                    </select>
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">
                      Quantity (liters)
                    </p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 1000"
                      type="number"
                      name="mobile_combustion_quantity"
                      value={mobile_combustion_quantity}
                      onChange={onChange}
                    />
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Cost ($)</p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 1500.00"
                      type="number"
                      name="mobile_combustion_cost"
                      value={mobile_combustion_cost}
                      onChange={onChange}
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="mt-4 flex items-center gap-2 text-primary text-sm font-bold hover:text-primary/80"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  Add Another Entry
                </button>
              </div>
            </details>
            <details className="flex flex-col rounded-lg border border-[#326744] bg-[#112217]/50 group">
              <summary className="flex cursor-pointer items-center justify-between gap-6 p-4">
                <p className="text-white text-base font-medium leading-normal">Fugitive Emissions</p>
                <span className="material-symbols-outlined text-white group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="px-4 pb-4 border-t border-[#326744]">
                <p className="text-[#92c9a4] text-sm font-normal leading-normal pt-4 pb-4">
                  Inputs for greenhouse gas leakages from equipment like refrigeration and AC units.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Gas Type</p>
                    <select
                      className="form-select flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4] px-[15px] text-sm"
                      name="fugitive_emissions_gas_type"
                      value={fugitive_emissions_gas_type}
                      onChange={onChange}
                    >
                      <option>Refrigerant</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">
                      Quantity (kg)
                    </p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 100"
                      type="number"
                      name="fugitive_emissions_quantity"
                      value={fugitive_emissions_quantity}
                      onChange={onChange}
                    />
                  </label>
                  <label className="flex flex-col">
                    <p className="text-white text-sm font-medium leading-normal pb-2">Cost ($)</p>
                    <input
                      className="form-input flex w-full min-w-0 rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#326744] bg-[#193322] focus:border-primary h-11 placeholder:text-[#92c9a4]/70 px-[15px] text-sm"
                      placeholder="e.g., 500.00"
                      type="number"
                      name="fugitive_emissions_cost"
                      value={fugitive_emissions_cost}
                      onChange={onChange}
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="mt-4 flex items-center gap-2 text-primary text-sm font-bold hover:text-primary/80"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  Add Another Entry
                </button>
              </div>
            </details>
          </div>
          {/* CTAs */}
          <div className="flex justify-end gap-4 mt-8 border-t border-[#326744] pt-6">
            <button
              type="button"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#23482f] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#2d5c3d]"
            >
              <span className="truncate">Save as Draft</span>
            </button>
            <button
              type="submit"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#112217] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90]"
            >
              <span className="truncate">Submit Period Data</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default DataEntryMain;
