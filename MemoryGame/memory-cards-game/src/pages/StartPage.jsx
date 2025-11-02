import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { settingsSchema } from '../utils/validationSchemas';

const StartPage = ({ onGameStart, defaultSettings }) => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(settingsSchema),
        defaultValues: defaultSettings,
    });

    const onSubmit = (data) => {
        // Перетворюємо рядок на число перед передачею
        onGameStart({ ...data, pairsCount: parseInt(data.pairsCount, 10) });
    };

    return (
        <div>
            <h1>Парні Картки</h1>
            <p>Оберіть кількість пар для гри.</p>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Кількість пар:</label>
                    <select {...register('pairsCount')}>
                        <option value="6">6 пар (легко)</option>
                        <option value="8">8 пар (середньо)</option>
                        <option value="10">10 пар (складно)</option>
                    </select>
                    {errors.pairsCount && <p style={{color: '#e76f51'}}>{errors.pairsCount.message}</p>}
                </div>
                <button type="submit">Почати гру</button>
            </form>
        </div>
    );
};

export default StartPage;