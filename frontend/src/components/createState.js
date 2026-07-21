import { useState } from "react";

export default function createState(initialValue) {
    const [state, setState] = useState(initialValue);

    return [state, setState];
}