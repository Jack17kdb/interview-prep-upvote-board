import { create } from 'zustand';
import axiosInstance from '@/lib/axios';
import { toast } from 'react-hot-toast';

interface Tip {
	id: number;
	topic: string;
	content: string;
	votes: number;
}

interface TipState {
	Tips: Tip[] | null;
	loading: boolean;
	getTips: () => Promise<void>;
	addTip: (topic: string, content: string) => Promise<void>;
	upvote: (id: number) => Promise<void>;
	filterTips: (topic: string) => Promise<void>;
}

export const useTipStore = create<TipState>((set) => ({
	Tips: null,
	loading: false,

	getTips: async() => {
		try{
			set({ loading: true });
			const res = await axiosInstance.get('/tips/');
			set({ Tips: res.data });
		} catch(error) {
			toast.error("Error fetching tips")
		} finally {
			set({ loading: false });
		}
	},

	addTips: async(data) => {
		try{
			set({ loading: true });
			const res = await axiosInstance.post('/tips/', data);
			set({ Tips: res.data });
			toast.success("Tip added successfully");
		} catch(error) { 
			toast.error("Error adding tips")
		} finally {
			set({ loading: false });
		}
	},

	upvote: async(id) => {
		try{
			const res = await axiosInstance.patch(`/tips/${id}/vote`);
			set((state) => ({
				Tips: state.Tips?.map((t) => (t.id === id ? res.data : t)) || null,
			}));
		} catch(error) {
			toast.error("Error voting for tip")
		}
	},

	filterTips: async(data) => {
		try{
			set({ loading: true });
			const res = await axiosInstance.post('/tips/filter', data);
			set({ Tips: res.data });
		} catch(error) {
			toast.error("Error iltering tips")
		} finally {
			set({ loading: false });
		}
	},
}));
