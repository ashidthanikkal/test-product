"use client";

import { SortOption } from "@/utils/types/sort.type";
import { MenuItem, Select, FormControl, InputLabel } from "@mui/material";

type SortSelectProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <FormControl
      size="small"
      sx={{
        minWidth: 100,

        "& .MuiOutlinedInput-root": {
          borderRadius: "12px",
          backgroundColor: "#fff",

          "& fieldset": {
            borderColor: "#e5e7eb",
          },

          "&:hover fieldset": {
            borderColor: "#000",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#000",
            borderWidth: "1.5px",
          },
        },

        "& .MuiInputLabel-root": {
          fontSize: "14px",
        },

        "& .MuiInputLabel-root.Mui-focused": {
          color: "#000",
        },
      }}
    >
      <InputLabel>Sort By</InputLabel>
      <Select
        value={value}
        label="Sort By"
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <MenuItem value="">Default</MenuItem>
        <MenuItem value="price-asc">Price: Low → High</MenuItem>
        <MenuItem value="price-desc">Price: High → Low</MenuItem>
        <MenuItem value="name-asc">Name: A → Z</MenuItem>
        <MenuItem value="name-desc">Name: Z → A</MenuItem>
      </Select>
    </FormControl>
  );
}
