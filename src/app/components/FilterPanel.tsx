import React, { useState } from "react";
import { Card, Button, Input, Select, DatePicker, Collapse } from "antd";
import './FilterPanel.css';

const { RangePicker } = DatePicker;
const { Panel } = Collapse;

const eventCategories = ["Access", "Data", "System", "Policy"];
const riskLevels = ["Low", "Medium", "High"];
const statuses = ["Allowed", "Blocked"];

export interface FilterState {
  dateRange: string;
  customRange: [string, string] | null;
  eventCategory: string | null;
  riskLevel: string | null;
  status: string | null;
  userOrDept: string | null;
  application: string | null;
  ipAddress: string;
  search: string;
}

const initialFilterState: FilterState = {
  dateRange: "24h",
  customRange: null,
  eventCategory: null,
  riskLevel: null,
  status: null,
  userOrDept: null,
  application: null,
  ipAddress: "",
  search: "",
};

const FilterPanel: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [customDateVisible, setCustomDateVisible] = useState(false);

  const handleChange = (field: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateRangeChange = (value: string) => {
    handleChange("dateRange", value);
    setCustomDateVisible(value === "custom");
    if (value !== "custom") {
      handleChange("customRange", null);
    }
  };

  const handleClearAll = () => {
    setFilters(initialFilterState);
  };

  const handleApply = () => {
    // TODO: Persist filters in URL query params and global state
    // This is a placeholder for now
    console.log("Apply filters", filters);
  };

  return (
    <Collapse defaultActiveKey={["1"]}>
      <Panel header="Filters" key="1">
        <div className="filter-panel-row">
          {/* Date Range Selector */}
          <Select
            value={filters.dateRange}
            onChange={handleDateRangeChange}
            style={{ minWidth: 120 }}
          >
            <Select.Option value="24h">24h</Select.Option>
            <Select.Option value="7d">7 Days</Select.Option>
            <Select.Option value="custom">Custom</Select.Option>
          </Select>
          {customDateVisible && (
            <RangePicker
              onChange={(_dates: any, dateStrings: [string, string]) =>
                handleChange("customRange", dateStrings)
              }
            />
          )}

          {/* Event Category */}
          <Select
            placeholder="Event Category"
            value={filters.eventCategory}
            onChange={(v: string) => handleChange("eventCategory", v)}
            style={{ minWidth: 140 }}
            allowClear
          >
            {eventCategories.map((cat) => (
              <Select.Option key={cat} value={cat}>
                {cat}
              </Select.Option>
            ))}
          </Select>

          {/* Risk Level */}
          <Select
            placeholder="Risk Level"
            value={filters.riskLevel}
            onChange={(v: string) => handleChange("riskLevel", v)}
            style={{ minWidth: 120 }}
            allowClear
          >
            {riskLevels.map((level) => (
              <Select.Option key={level} value={level}>
                {level}
              </Select.Option>
            ))}
          </Select>

          {/* Status */}
          <Select
            placeholder="Status"
            value={filters.status}
            onChange={(v: string) => handleChange("status", v)}
            style={{ minWidth: 120 }}
            allowClear
          >
            {statuses.map((status) => (
              <Select.Option key={status} value={status}>
                {status}
              </Select.Option>
            ))}
          </Select>

          {/* User / Department */}
          <Input
            placeholder="User / Department"
            value={filters.userOrDept || ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("userOrDept", e.target.value)}
            style={{ minWidth: 160 }}
          />

          {/* Application Name */}
          <Input
            placeholder="Application Name"
            value={filters.application || ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("application", e.target.value)}
            style={{ minWidth: 160 }}
          />

          {/* IP Address */}
          <Input
            placeholder="IP Address"
            value={filters.ipAddress}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("ipAddress", e.target.value)}
            style={{ minWidth: 140 }}
          />

          {/* Search Bar */}
          <Input
            placeholder="Search (Event ID or User)"
            value={filters.search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("search", e.target.value)}
            style={{ minWidth: 200 }}
          />
        </div>
        <div className="filter-panel-actions">
          <Button onClick={handleClearAll}>Clear All</Button>
          <Button type="primary" onClick={handleApply}>
            Apply
          </Button>
        </div>
      </Panel>
    </Collapse>
  );
};

export default FilterPanel;
