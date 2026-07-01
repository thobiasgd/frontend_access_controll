// src/pages/BI.jsx
import Header from "../components/header/Header";

import BiTotalAccesses from "../components/bi/BiTotalAccesses";
import BiHourlyAccessChart from "../components/bi/BiHourlyAccessChart";
import BiAccessBySector from "../components/bi/BiAccessBySector";
import BiActiveUsers from "../components/bi/BiActiveUsers";
import BiOfflineControllers from "../components/bi/BiOfflineControllers";
import BiExtraHoursUsage from "../components/bi/BiExtraHoursUsage";
import BiUserRanking from "../components/bi/BiUserRanking";

function BI() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Linha 1 - 3 cards */}
      <div className="grid grid-cols-2 gap-6 px-10 pt-10">
        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-[500px]">
          <BiHourlyAccessChart />
        </div>

        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-[500px]">
          <BiAccessBySector />
        </div>
      </div>

      {/* Linha 2 - 4 cards */}
      <div className="grid grid-cols-4 gap-6 px-10 pb-10 pt-6">
        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-60">
          <BiTotalAccesses />
        </div>
        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-60">
          <BiActiveUsers />
        </div>

        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-60">
          <BiExtraHoursUsage />
        </div>

        <div className="rounded-3xl bg-[#D6D6B1] shadow-2xl p-4 h-60">
          <BiUserRanking />
        </div>
      </div>
    </div>
  );
}

export default BI;
