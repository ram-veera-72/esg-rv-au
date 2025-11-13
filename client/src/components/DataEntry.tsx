import React from 'react';
import SideNavBar from './SideNavBar';
import DataEntryMain from './DataEntryMain';

interface DataEntryProps {
  token: string;
}

const DataEntry: React.FC<DataEntryProps> = ({ token }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full">
      <SideNavBar />
      <DataEntryMain token={token} />
    </div>
  );
};

export default DataEntry;
