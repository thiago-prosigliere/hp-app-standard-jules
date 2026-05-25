import { useFavoritesStore } from '../lib/hooks/useFavoritesStore';

export function FavButton(props: { id: string }) {
  const isFav = useFavoritesStore((s) => s.isFav(props.id));
  const toggle = useFavoritesStore((s) => s.toggleFav);

  const onClick = () => {
    console.log("clicked fav", props.id)
    toggle(props.id)
  };

  return (
    <button
      onClick={onClick}
      style={{
        position: "absolute",
        top: 8,
        right: 8,
        background: "rgba(0,0,0,0.4)",
        border: "none",
        borderRadius: "9999px",
        width: 32,
        height: 32,
        cursor: "pointer",
        fontSize: 18,
        zIndex: 20
      }}
    >
      {isFav ? "❤" : "🤍"}
    </button>
  );
}
