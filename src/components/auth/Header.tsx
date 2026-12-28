import React from "react";

interface IHeaderProps {
  title: string;
}
export const Header = ({ title }: IHeaderProps) => {
  return <h1 className="w-full text-center font-semibold">{title}</h1>;
};
