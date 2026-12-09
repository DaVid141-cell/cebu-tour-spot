import {Field, FieldLabel} from "@/components/ui/field"
import {Input} from "@/components/ui/input";
import { Button } from "./button";
export default function NavBar () {
    return (
        <header className="top-0 flex justify-around items-center justigy-between gap-8 px-6 py-8 border-b-2">
            {/*logo or name*/} 
            <div>
                <h1>Cebu Tour Spot</h1>
            </div>

            {/* search bar*/}
            <div className="w-150">
                <Field orientation="horizontal">
                    <Input
                        id="search_id"
                        type="search"
                        placeholder="Search your spot to visit"
                    />
                    <Button>Search</Button>
                </Field>
            </div>

            {/* nav btn*/}
            <nav className="flex items-center gap-8">
                <ul className="flex items-center gap-8 text-lg">
                    <li>
                        <a className="nav-link">
                            Places
                        </a>
                    </li>
                    <li>
                        <a className="nav-link">
                            Near Me
                        </a>
                    </li>
                    <li>
                        <a className="nav-link">
                            Map
                        </a>
                    </li>
                </ul>
            </nav>

            {/* login/signup btn*/}
            <div className="flex gap-4">
                <div className="bg-[#4F5DFF] px-8 py-2">
                    <a className="">Login</a>
                </div>
                
                <div className="bg-[#4F5DFF] px-8 py-2">
                    <a>Sign-up</a>
                </div>
            </div>
        </header>
    )
}