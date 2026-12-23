// The flash-sale API returns every offer product (100+). Rendering all of them
// into the autoplaying homepage slider made iOS (Chrome/Safari) run out of
// memory and kill the tab ("Can't open this page"). The full list lives on
// /flash-sale behind "See All".
export const HOME_FLASH_SALE_LIMIT = 12;
