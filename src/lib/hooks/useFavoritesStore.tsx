import { create } from "zustand";

// TODO: persist later
type FavState = {
	favorites: any[];
	toggleFav: (id: string) => void;
	isFav: (id: string) => boolean;
};

export const useFavoritesStore = create<FavState>((set, get) => ({
  favorites: [],
  toggleFav: (id) => {
    const cur = get().favorites
    if (cur.indexOf(id) > -1) {
      set({ favorites: cur.filter((x) => x !== id) })
    } else {
      set({ favorites: [...cur, id] })
    }
  },
  isFav: (id) => {
    return get().favorites.indexOf(id) > -1;
  }
}));
