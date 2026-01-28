
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast'; 

// --- Inline SVG Icons (Replacing heroicons-react) ---

// Icon for closing the modal (X Mark)
const CloseIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

// Icon for navigating back (Arrow Left)
const BackIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

// Icon for the image placeholder (Photo/Gallery)
const ImageIcon = ({ className = "w-24 h-24" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.818 2.818m-11.5-3.5h.01M21.75 12a9.75 9.75 0 10-19.5 0 9.75 9.75 0 0019.5 0z" />
    </svg>
);


// Component for creating a new post
const PostCreate = ({ closeModal, onPostCreated }) => {
    const [caption, setCaption] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    // State to track the creation step: 'select' (file upload), 'caption' (writing text)
    const [step, setStep] = useState('select'); 
    
    // --- Handlers ---
    
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            // Create a local URL for image preview
            setImagePreview(URL.createObjectURL(file));
            setStep('caption'); // Move directly to captioning after file selection
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!imageFile) {
            toast.error('Please select an image to post.');
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('caption', caption);
        // CRITICAL: Ensure the field name ('image') matches your multer configuration: single('image')
        formData.append('image', imageFile); 
        
        try {
            const response = await axios.post('http://localhost:4000/api/post/new', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

            toast.success(response.data.message || 'Post created successfully!');
            onPostCreated(response.data.post); 
            closeModal(); 

        } catch (error) {
            console.error('Post creation error:', error);
            const errorMessage = error.response?.data?.message || 'Failed to create post.';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // --- Tailwind CSS Classes for Instagram-like design ---
    const instagramModalStyle = "fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4";
    // Large modal with rounded corners and shadow
    const instagramCardStyle = "bg-white rounded-xl shadow-2xl max-w-3xl w-full overflow-hidden transform transition-all duration-300"; 
    const headerStyle = "flex items-center justify-between p-3 border-b border-gray-200";
    const buttonShareStyle = "text-blue-500 font-bold text-sm hover:text-blue-700 disabled:text-blue-300 disabled:cursor-not-allowed transition duration-150";
    const buttonBackStyle = "text-gray-500 hover:text-gray-700 transition duration-150";
    
    // Enhanced File Select Area
    const imagePlaceholderStyle = "flex flex-col items-center justify-center h-full w-full min-h-[500px] text-gray-400 p-4"; 
    const selectButtonStyle = "bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 transition shadow-md";
    const textareaStyle = "w-full p-3 border-none resize-none focus:ring-0 text-sm h-48";
    
    // --- Render Logic ---

    const renderHeader = () => {
        switch (step) {
            case 'select':
                return (
                    <>
                        {/* Close Button using XMark SVG */}
                        <button onClick={closeModal} className={buttonBackStyle}><CloseIcon /></button>
                        <h2 className="text-base font-bold">Create new post</h2>
                        <div className="w-6 h-6"></div> {/* Spacer */}
                    </>
                );
            case 'caption':
                return (
                    <>
                        {/* Back Button using ArrowLeft SVG */}
                        <button onClick={() => setStep('select')} className={buttonBackStyle}><BackIcon /></button>
                        <h2 className="text-base font-bold">Write a caption</h2>
                        <button
                            onClick={handleSubmit}
                            disabled={loading || !imageFile}
                            className={buttonShareStyle}
                        >
                            {loading ? 'Sharing...' : 'Share'}
                        </button>
                    </>
                );
            default:
                return null;
        }
    };

    const renderContent = () => {
        if (step === 'select') {
            return (
                <div className={imagePlaceholderStyle + " border-dashed border-2 border-gray-300"}>
                    {/* Image Placeholder using Photo SVG */}
                    <ImageIcon className="w-24 h-24 mb-4 text-gray-300" />
                    <span className="text-xl font-light mb-4">Drag photos and videos here</span>
                    
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="file-upload"
                    />
                    <button
                        type="button"
                        className={selectButtonStyle}
                        onClick={() => document.getElementById('file-upload').click()}
                    >
                        Select from computer
                    </button>
                </div>
            );
        }

        if (step === 'caption') {
            return (
                <div className="flex flex-col md:flex-row">
                    {/* Image Preview Area - Optimized for large images */}
                    <div className="md:w-3/5 border-r border-gray-200 flex items-center justify-center bg-black min-h-[400px] max-h-[600px] overflow-hidden">
                        <img
                            src={imagePreview}
                            alt="Post Preview"
                            className="w-full h-full object-contain" 
                        />
                    </div>

                    {/* Caption Area */}
                    <div className="md:w-2/5 flex flex-col">
                        <div className="p-3 flex items-center border-b border-gray-200">
                            {/* User Avatar Placeholder */}
                            <div className="w-8 h-8 bg-gray-200 rounded-full mr-3 border-2 border-gray-100 shadow-sm"></div>
                            <span className="font-semibold text-sm text-gray-800">YourUsername</span>
                        </div>
                        
                        <textarea
                            className={textareaStyle + " flex-grow"}
                            placeholder="Write a caption..."
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            maxLength={2200}
                        />

                        <div className="p-3 border-t border-gray-200 flex justify-end items-center text-gray-400">
                            <span className="text-xs">{caption.length}/2,200</span>
                        </div>
                    </div>
                </div>
            );
        }
    };


    // Render the component
    return (
        <div className={instagramModalStyle} onClick={closeModal}>
            <div className={instagramCardStyle} onClick={(e) => e.stopPropagation()}>
                {/* Header Section */}
                <div className={headerStyle}>
                    {renderHeader()}
                </div>

                {/* Content Section */}
                <form onSubmit={handleSubmit} className="h-full">
                    {renderContent()}
                </form>
            </div>
        </div>
    );
};

export default PostCreate;
