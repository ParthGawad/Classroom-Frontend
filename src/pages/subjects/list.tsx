import { CreateButton } from '@/components/refine-ui/buttons/create'
import { DataTable } from '@/components/refine-ui/data-table/data-table'
import { Breadcrumb } from '@/components/refine-ui/layout/breadcrumb'
import { ListView } from '@/components/refine-ui/views/list-view'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DEPARTMENT_OPTIONS } from '@/constants'
import { useTable } from '@refinedev/react-table'
import { Search } from 'lucide-react'
import React, { useMemo, useState } from 'react'
import {Subject} from "@/types"
import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'

const SubjectsList = () => {

  const [searchQuery,setsearchQuery] = useState('')
  const [selectedDepartment, setselectedDepartment] = useState('all')


  const departmentFilters = selectedDepartment === 'all' ? [] : [{
    field : 'deparment', operator : 'eq' as const, value : selectedDepartment
  }]
  const searchFilters = searchQuery ? [{
    field : 'name', operator : 'contains' as const, value : searchQuery 
  }] : [];

  const SubjectTable = useTable<Subject>({
    columns : useMemo<ColumnDef<Subject>[]>(() =>   [
      {
        id : 'code',
        accessorKey : 'code',
        size : 100,
        header : () => <p className='column-title ml-2'>Code</p>,
        cell : ({getValue}) => <Badge>{getValue<String>()}</Badge>
      },
      {
        id : 'name',
        accessorKey : 'name',
        size : 100,
        header : () => <p className='column-title'>Name</p>,
        cell : ({getValue}) => <span className='text-foreground'> {getValue<String>()}</span>,
        filterFn : 'includesString'
      },
      {
        id : 'department',
        accessorKey : 'department',
        size : 150,
        header : () => <p className='column-title'>Department</p>,
        cell : ({getValue}) => <Badge variant="secondary">{getValue<String>()}</Badge>
      }, 
      {
        id : 'description',
        accessorKey : 'description',
        size : 300,
        header : () => <p className='column-title'>Description</p>,
        cell : ({getValue}) => <span className='truncate line-clamp-2'>{getValue<String>()}</span>
      }
    ],[]),
    
    refineCoreProps : {
      resource : 'subjects',
      pagination : {pageSize : 10, mode : 'server'},
      filters : {
        permanent : [...departmentFilters,...searchFilters]
      },
      sorters : {
        initial : [{
          field : 'id', order : 'desc' 
        }]
      },
    }
  }) // tanstack table

  
  return (
    <ListView>
      <Breadcrumb />
      <h1 className='page-title'>Subjects</h1>

      <p>Quick Access to essential metrics & management tools</p>

      <div className='intro-row'>
        <div className='actions-row'>
          <div className='search-field'>

            <Search className='search-icon'/>
            <input 
              type="text"
              placeholder='type to search'
              value={searchQuery}
              onChange={(e)=>setsearchQuery(e.target.value)}
              className='pl-10 w-full'
            />

          </div>

          <div>
            {/* the select tag is used to set a base for the drop-down menu */}
            <Select 
              value={selectedDepartment}
              onValueChange={setselectedDepartment}
            >
              {/* Placeholder for the menu */}
              <SelectTrigger> 
                <SelectValue placeholder="Filter by department"/>
              </SelectTrigger>

              {/* options to display in the drop-down menu */}
              <SelectContent>
                <SelectItem value='all'>
                    All Departments
                </SelectItem>

                {/* Mapping of different department variables from index.ts & assigning it as a option in drop-down menu */}
                {DEPARTMENT_OPTIONS.map(dept=>(
                  <SelectItem key={dept.label} value={dept.value} >
                      {dept.value}
                  </SelectItem>
                ))}

              </SelectContent>

            </Select>    

            <CreateButton className='my-5 shrink-2' />

          </div>
        
        </div>
      </div>
    
      <DataTable table={SubjectTable}/>

    </ListView>
  )
}

export default SubjectsList