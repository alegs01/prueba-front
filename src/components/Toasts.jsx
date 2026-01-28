import { useToast } from '../context/ToastContext';
import Alert from './Alert';

const Toasts = () => {
    const { toasts, removeToast } = useToast();

    return (
        <div className="fixed top-6 right-6 z-50 space-y-3 w-96 max-w-full">
            {toasts.map(t => (
                <div key={t.id} className="shadow-lg">
                    <Alert
                        type={t.type}
                        title={t.title}
                        message={t.message}
                        onClose={() => removeToast(t.id)}
                    />
                </div>
            ))}
        </div>
    );
};

export default Toasts;
