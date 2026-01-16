import { useEffect, useState } from 'react';
import { useFoodDataMutate } from '../../hooks/useFoodDataMutate';
import { FoodData } from '../../interface/FoodData';

import "./modal.css";

interface InputProps {
    label: string,
    value: string | number,
    updateValue(value: any): void,
    placeholder?: string 
}   

interface ModalProps {
    closeModal(): void
}

const Input = ({ label, value, updateValue, placeholder }: InputProps) => {
    return (
        <div className="input-group">
            <label>{label}</label>
            <input 
                placeholder={placeholder}
                value={value} 
                onChange={event => updateValue(event.target.value)} />
        </div>
    )
}

export function CreateModal({ closeModal }: ModalProps){
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState("");
    const { mutate, isSuccess, isLoading } = useFoodDataMutate();

    const submit = () => {
        const foodData: FoodData = { title, price, image }
        mutate(foodData)
    }

    useEffect(() => {
        if(!isSuccess) return 
        closeModal();
    }, [isSuccess, closeModal])

    return(
        <div className="modal-overlay">
            <div className="modal-body">
                <h2>Cadastre um novo item no cardápio</h2>
                
                <form className="input-container">
                    <Input 
                        placeholder='Nome do produto'
                        label="Título" 
                        value={title} 
                        updateValue={setTitle}/>
                    <Input 
                        label="Preço" 
                        value={price} 
                        updateValue={setPrice}/>
                    <Input 
                        label="Imagem" 
                        value={image} 
                        updateValue={setImage}
                        placeholder='URL da imagem'/>
                </form>
                
                <div className="container-buttons">
                    <button type="button" onClick={closeModal} className="btn-cancel">
                        cancelar
                    </button>
                    <button type="button" onClick={submit} className="btn-secondary">
                        {isLoading ? 'postando...' : 'postar'}
                    </button>
                </div>
            </div>
        </div>
    )
}