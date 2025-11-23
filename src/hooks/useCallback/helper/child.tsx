import {memo} from "react";

const Child = memo(({ onAdd }: {
    onAdd: () => void;
}) => {
    console.log("🔥 Child RENDER");
    return <button onClick={onAdd}>Add Todo (Child)</button>;
});

export default Child;