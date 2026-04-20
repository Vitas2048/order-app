'use client';

import React from 'react';
import { AddressSuggestions } from 'react-dadata';
import 'react-dadata/dist/react-dadata.css';

interface Props {
    onChange?: (value?: string) => void;
}

export const AdressInput: React.FC<Props> = ({ onChange }) => {
    return (
        <AddressSuggestions
            token="6867ba6cf1fc41c8f3dc318b6b8bcd89ef931426"
            onChange={(data) => onChange?.(data?.value)}
        />
    );
};
