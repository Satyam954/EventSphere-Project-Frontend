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
            search:searchParams.get("search") || "" ,
            city:searchParams.get("city") || ""
        }
    },[searchParams])


    function updateParams(updates) {  //this fucnction update  the url 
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
        } if (filters.city) {
            params.set("city",String(filters.city))
        }
        // params.set("page", page)
        return params.toString()
    }

    return { updateParams, apiQueryString, searchParams, filters }
}