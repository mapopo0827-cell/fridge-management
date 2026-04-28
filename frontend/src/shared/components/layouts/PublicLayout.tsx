export const PublicLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <main className="flex flex-1 items-center justify-center">
                {children}
            </main>
        </div>
    );
};