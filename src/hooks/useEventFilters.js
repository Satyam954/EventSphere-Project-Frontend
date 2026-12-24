import { useMemo } from "react"
import { useSearchParams } from "react-router"


export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams()

    const isPaidParams = searchParams.get("isPaid")
    const filters = useMemo(() => {  //use memo memorise the  value and give the same value until  the dependency arry value have any change
        return {
            format: searchParams.get("format") || "",
            isPaid: isPaidParams === "true" ? true : isPaidParams === "false" ? false : "",
            category: searchParams.get("category") || "",
            search: searchParams.get("search") || "",
            city: searchParams.get("city") || "All",
            sort: searchParams.get("sort") || "startDate",
            order: searchParams.get("order") || "asc"
        }
    }, [searchParams])


    function updateParams(updates) {  //this fucnction update  the url 
        // params.set(key, value) ka behavior aisa hai: Agar key alag (nayi) hai: toh purani keys waisi hi rehti hain, aur nayi key uske saath jud (add) jaati hai.
        // Agar key pehle se maujood (same) hai: toh sirf usi key ki value update (replace) hoti hai, baaki doosri keys ko woh haath bhi nahi lagata.
        const params = new URLSearchParams(searchParams);
        // console.log(updates);
        Object.entries(updates).forEach(([key, value]) => {
            if (value !== undefined && value !== "" && value !== null) {
                params.set(key, String(value));
            } else {
                params.delete(key);
            }

        });
        setSearchParams(params);
    }

    function apiQueryString() {  //help in api qurrey to call the api and set all filters 
        const params = new URLSearchParams()
        if (filters.format) {
            params.set("format", filters.format)
        }
        if (filters.isPaid !== "") {
            params.set("isPaid", String(filters.isPaid))
        }
        if (filters.category) {
            params.set("category", String(filters.category))
        } if (filters.search) {
            params.set("search", String(filters.search))
        } if (filters.city !== "All") {
            params.set("city", String(filters.city))
        } if (filters.sort) {
            params.set("sort", String(filters.sort))
        } if (filters.order) {
            params.set("order", String(filters.order))
        }
        // params.set("page", page)
        return params.toString()
    }


    const hasActiveFilter = useMemo(() => {
        return Boolean(filters.format ||
            filters.isPaid !== "" || filters.category ||
            filters.city !== "All" ||
            filters.search ||
            filters.sort !== "startDate" ||
            filters.order !== "asc")
    },
        [filters])
    // console.log(hasActiveFilter);

    function resetFilter() {
        setSearchParams(new URLSearchParams())
    }

    return { updateParams, apiQueryString, searchParams, filters, hasActiveFilter ,resetFilter}
}