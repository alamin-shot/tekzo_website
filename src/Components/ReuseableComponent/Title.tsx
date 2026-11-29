import type { ChildrenOnlyProps } from "@/types/props/catalog";
const Title = ({ children }: ChildrenOnlyProps) => {
  return (
    <div className="">
      <h2 className="w-fit text-lg md:text-2xl xl:text-3xl font-semibold tracking-tight capitalize text-gray-900">
        {children}
      </h2>
    </div>
  );
};

export default Title;
