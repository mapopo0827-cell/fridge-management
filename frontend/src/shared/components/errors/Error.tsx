import { type FieldError } from "react-hook-form";

export interface Props {
    error?: FieldError;
}

export const Error = ({ error }: Props) => {
    if (!error) return null;

    return <p className="text-red-500 text-[15px]">{error.message}</p>;
};
