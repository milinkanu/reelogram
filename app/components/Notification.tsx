"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type NotificationType = "success" | "error" | "info" | "warning";

interface Notification {
    message: string;
    type: NotificationType;
    id: number;
}

interface NotificationContextType {
    showNotification: (message: string, type: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
    undefined
);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error(
            "useNotification must be used within a NotificationProvider"
        );
    }
    return context;
};

export const NotificationProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const [notification, setNotification] = useState<Notification | null>(null);

    const showNotification = (message: string, type: NotificationType) => {
        const id = Date.now();
        setNotification({ message, type, id });
        setTimeout(() => {
            setNotification((current) => (current?.id === id ? null : current));
        }, 3000);
    };

    const getBackgroundColor = (type: NotificationType) => {
        switch (type) {
            case "success": return "bg-green-500";
            case "error": return "bg-red-500";
            case "warning": return "bg-yellow-500";
            case "info": return "bg-blue-500";
            default: return "bg-gray-800";
        }
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notification && (
                <div className={`fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white transition-all transform duration-300 ease-in-out z-50 ${getBackgroundColor(notification.type)}`}>
                    {notification.message}
                </div>
            )}
        </NotificationContext.Provider>
    );
};
