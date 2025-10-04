interface MainImage {
  url_570xN: string;
}

interface ListingItem {
  listing_id: number;
  url?: string;
  MainImage?: MainImage;
  title?: string;
  currency_code?: string;
  price?: string;
  quantity?: number;
}

interface ListingProps {
  items?: ListingItem[];
}

function Listing({ items = [] }: ListingProps) {
  const formatPrice = (code: string, price: string): string => {
    switch (code) {
      case "USD":
        return `$${price}`;
      case "EUR":
        return `€${price}`;
      default:
        return `${price} ${code}`;
    }
  };

  const getQuantityLevel = (quantity: number): string => {
    if (quantity <= 10) return "level-low";
    if (quantity <= 20) return "level-medium";
    return "level-high";
  };

  const truncateTitle = (title: string): string => {
    if (title.length > 50) {
      return `${title.substring(0, 50)}…`;
    }
    return title;
  };

  return (
    <div className="item-list">
      {items.map((item) => {
        if (!item.title || !item.listing_id) {
          return null;
        }
        return (
          <div className="item" key={item.listing_id}>
            <div className="item-image">
              <a href={item.url}>
                <img src={item.MainImage?.url_570xN} alt={item.title} />
              </a>
            </div>
            <div className="item-details">
              <p className="item-title">{truncateTitle(item.title)}</p>
              <p className="item-price">
                {formatPrice(item.currency_code || "", item.price || "")}
              </p>
              <p className={`item-quantity ${getQuantityLevel(item.quantity || 0)}`}>
                {item.quantity} left
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Listing;

