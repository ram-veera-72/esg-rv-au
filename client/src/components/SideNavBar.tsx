import React from 'react';

const SideNavBar: React.FC = () => {
  return (
    <aside className="flex-shrink-0 w-64 bg-[#112217] flex flex-col justify-between p-4 border-r border-[#326744]/20">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            data-alt="CarbonTrack company logo"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwZLs33-w2uCJm8F5wKsU6NY0JlXkh24trLzMpXnhltp3yFmfgsrRQU847boShNevKY19VfG7Wnh_OaCXVZ8AiaGvnESXaKR0iCHAG0yxmUBWhzEtNTIpAYW4VOPCchask_0VpMEBTU_HX8blfircChAoKdRAyUR1IIQUnxFN-ihM70gx-cP6_Ry0vn6pXx_Vz32g1xoDnJk1SH9DqB7m3CYVhm9iHFc1qCuEvjf33WhiY0w9PmIRQkgQ_rrMgMXts_OGkkNMMWmYh")',
            }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-white text-base font-medium leading-normal">CarbonTrack</h1>
            <p className="text-[#92c9a4] text-sm font-normal leading-normal">Sustainability Platform</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 mt-4">
          <a
            className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-[#23482f]/50 rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <p className="text-sm font-medium leading-normal">Dashboard</p>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#23482f] text-white"
            href="#"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              table_chart
            </span>
            <p className="text-sm font-medium leading-normal">Data Entry</p>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-[#23482f]/50 rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined">bar_chart</span>
            <p className="text-sm font-medium leading-normal">Reports</p>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-[#23482f]/50 rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined">settings</span>
            <p className="text-sm font-medium leading-normal">Settings</p>
          </a>
        </nav>
      </div>
      <div className="flex flex-col gap-4">
        <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#112217] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90">
          <span className="truncate">New Report</span>
        </button>
        <div className="flex flex-col gap-1">
          <a
            className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white"
            href="#"
          >
            <span className="material-symbols-outlined">help</span>
            <p className="text-sm font-medium leading-normal">Help</p>
          </a>
          <a
            className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white"
            href="#"
          >
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default SideNavBar;
