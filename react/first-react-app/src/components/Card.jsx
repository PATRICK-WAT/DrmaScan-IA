import { Children } from "react";

export const Card = ({
    Children, className
}) => (
    <div className={'bg-white rounded-2xl shadow p-4 ${className}'}>
        {Children}
    </div>
);