import Select, {MultiValue, StylesConfig} from "react-select";

export type Option = {
    value: string;
    label: string;
};

type Props = {
    options: Option[];
    value: Option[];
    onChange: (value: Option[]) => void;
    placeholder?: string;
    isDisabled?: boolean;
};

const styles: StylesConfig<Option, true> = {
    control: (base, state) => ({
        ...base,
        backgroundColor: "#ffffff",
        borderColor: state.isFocused ? "#f2b94b" : "#dcdfe4",
        boxShadow: "none",
        minHeight: 40,
        "&:hover": {
            borderColor: "#f2b94b",
        },
    }),
    menu: (base) => ({
        ...base,
        backgroundColor: "#ffffff",
        zIndex: 20,
    }),
    option: (base, state) => ({
        ...base,
        backgroundColor: state.isFocused ? "#f7f7f8" : "#ffffff",
        color: "#1f2933",
        cursor: "pointer",
    }),
    multiValue: (base) => ({
        ...base,
        backgroundColor: "#f2f2f2",
        borderRadius: 6,
    }),
    multiValueLabel: (base) => ({
        ...base,
        color: "#1f2933",
        fontWeight: 500,
    }),
    multiValueRemove: (base) => ({
        ...base,
        cursor: "pointer",
        ":hover": {
            backgroundColor: "#e0e0e0",
            color: "#000",
        },
    }),
    placeholder: (base) => ({
        ...base,
        color: "#9ca3af",
    }),
};

export function CategoryMultiSelect({options, value, onChange, placeholder = "Select...", isDisabled = false,}: Props) {
    return (
        <Select
            isMulti
            options={options}
            value={value}
            isDisabled={isDisabled}
            placeholder={placeholder}
            onChange={(v: MultiValue<Option>) => onChange([...v])}
            styles={styles}
            closeMenuOnSelect={false}
            hideSelectedOptions={false}
        />
    );
}
