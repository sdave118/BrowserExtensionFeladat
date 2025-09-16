export async function getExtentions() {
    try {
        const res = await fetch('./data.json');

        if (!res.ok) {console.log('Error fetching data'); return [];}

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}