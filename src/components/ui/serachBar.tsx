"use client";

import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import { Product } from "@/utils/types/product.type";

type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
  options: Product[];
  loading: boolean;
  onSelect: (product: Product | null) => void;
};

export default function ProductSearch({
  value,
  onChange,
  options,
  loading,
  onSelect,
}: ProductSearchProps) {
  return (
   <Autocomplete
  freeSolo
  options={options}
  isOptionEqualToValue={(option, value) => option.id === value.id}
  getOptionLabel={(option) =>
    typeof option === "string" ? option : option.title
  }
  loading={loading}
  onChange={(_, newValue) => {
    if (typeof newValue !== "string") {
      onSelect(newValue);
    }
  }}
  inputValue={value}
  onInputChange={(_, newInputValue) => {
    onChange(newInputValue);
  }}
  sx={{
    width: "100%",
    maxWidth: 400,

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
  }}
  renderOption={(props, option) => (
    <li {...props} key={option.id}>
      {option.title}
    </li>
  )}
  renderInput={(params) => (
    <TextField
      {...params}
      size="small"
      placeholder="Search products..."
      slotProps={{
        input: {
          ...params.InputProps,
          startAdornment: (
            <>
              <InputAdornment position="start">
                <SearchIcon fontSize="medium" />
              </InputAdornment>
              {params.InputProps.startAdornment}
            </>
          ),
          endAdornment: (
            <>
              {loading ? <CircularProgress size={18} /> : null}
              {params.InputProps.endAdornment}
            </>
          ),
        },
      }}
    />
  )}
/>

  );
}
