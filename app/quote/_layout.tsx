import React from "react";
import { Slot } from "expo-router";

const QuoteLayout = () => {
    // Use Slot so nested routes under /quote render correctly (e.g., /quote/stepPrices)
    return <Slot/>;
};

export default QuoteLayout;