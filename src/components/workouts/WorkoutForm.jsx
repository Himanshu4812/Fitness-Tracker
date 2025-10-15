import React, { useState, useEffect } from 'react';

const workoutTypes = ['Strength Training', 'Cardio', 'Flexibility', 'HIIT'];

const InputField = ({ id, label, type = 'text', value, onChange, required, children, ...props }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
            {label}
        </label>
        {children ? (
            React.cloneElement(children, { id, value, onChange, required, ...props })
        ) : (
            <input
                type={type}
                id={id}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-primary focus:outline-none transition"
                {...props}
            />
        )}
    </div>
);

const WorkoutForm = ({ onSubmit, onClose, initialData }) => {
    const getInitialState = () => ({
        date: new Date().toISOString().split('T')[0],
        type: workoutTypes[0],
        name: '',
        duration: '',
        calories: '',
        notes: '',
    });

    const [formData, setFormData] = useState(initialData || getInitialState());
    
    useEffect(() => {
        if (initialData) {
            setFormData({
                ...getInitialState(),
                ...initialData,
                date: initialData.date ? new Date(initialData.date).toISOString().split('T')[0] : getInitialState().date,
            });
        } else {
            setFormData(getInitialState());
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const isEditing = !!initialData;

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField id="date" label="Date" type="date" value={formData.date} onChange={handleChange} required />
                <InputField id="type" label="Workout Type" value={formData.type} onChange={handleChange} required>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-primary focus:outline-none transition">
                        {workoutTypes.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </InputField>
            </div>
            
            <InputField id="name" label="Workout Name" placeholder="e.g., Morning Run, Chest Day" value={formData.name} onChange={handleChange} required />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField id="duration" label="Duration (minutes)" type="number" min="1" placeholder="e.g., 45" value={formData.duration} onChange={handleChange} required />
                <InputField id="calories" label="Calories Burned (kcal)" type="number" min="1" placeholder="e.g., 300" value={formData.calories} onChange={handleChange} />
            </div>

            <InputField id="notes" label="Notes" value={formData.notes} onChange={handleChange}>
                <textarea rows="4" placeholder="e.g., Felt strong today, increased weight on bench press." className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-primary focus:outline-none transition" />
            </InputField>

            <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                    Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors">
                    {isEditing ? 'Update Workout' : 'Save Workout'}
                </button>
            </div>
        </form>
    );
};

export default WorkoutForm;
