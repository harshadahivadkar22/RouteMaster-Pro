import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';

const Toast = () => {
  const { toast } = useAuth();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 20, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-xl shadow-lg border backdrop-blur-md"
          style={{
            backgroundColor: toast.type === 'error' ? 'rgba(254, 226, 226, 0.9)' : 'rgba(209, 250, 229, 0.9)',
            borderColor: toast.type === 'error' ? '#fecaca' : '#a7f3d0',
            color: toast.type === 'error' ? '#991b1b' : '#065f46'
          }}
        >
          {toast.type === 'error' ? <FiXCircle className="text-xl" /> : <FiCheckCircle className="text-xl" />}
          <p className="font-semibold">{toast.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default React.memo(Toast);
