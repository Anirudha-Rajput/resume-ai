import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { saveResume } from '../features/resume/resumeSlice';

export function useAutoSave(delay = 1500) {
  const dispatch = useDispatch();
  const { currentResume, saveStatus } = useSelector((state) => state.resume);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!currentResume?._id || saveStatus !== 'unsaved') return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      dispatch(
        saveResume({
          id: currentResume._id,
          payload: currentResume,
        })
      );
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentResume, saveStatus, delay, dispatch]);
}